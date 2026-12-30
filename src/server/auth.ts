import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { eq } from "drizzle-orm";
import { app } from "@/config/app";
import { getDb, type Database } from "@/db/client";
import * as schema from "@/db/schema";
import { waitUntil } from "@vercel/functions";
import { deleteUnapprovedSubmissions, sweepExpired } from "./account";
import { limitAction } from "./limits";
import { mailMode, sendMail, type Mail, type SendMail } from "./mail";

const MINUTE = 60;
/** Without the address, which doesn't belong in logs. */
const reportMail = () => console.error("An email could not be sent.");
export const NAME_MAX = 40;

/** The name appears on public profiles and shared images, so its length is limited. */
function cleanName(name: unknown): string {
  const trimmed = typeof name === "string" ? name.trim() : "";
  if (!trimmed || trimmed.length > NAME_MAX) {
    throw new APIError("BAD_REQUEST", { message: `Enter a name of up to ${NAME_MAX} characters.` });
  }
  return trimmed;
}

const HOUR = 60 * MINUTE;

/** Email links end here. The page reads what happened from the address. */
const linkTo = (url: string, page: string) => {
  const link = new URL(url);
  link.searchParams.set("callbackURL", page);
  return link.href;
};

/** `mail` is null on a live site without email settings, which turns off everything that needs a message. */
export function createAuth(db: Database, secret: string, mail: SendMail | null = null) {
  /** Messages never contain the person's name, because a stranger could sign up with your address and an advert as the name. */
  const send = async (userId: string, message: Mail) => {
    try {
      await limitAction(db, userId, "email");
    } catch {
      // Saying so would tell a stranger that the account exists.
      return;
    }
    await mail?.(message).catch(reportMail);
  };
  const passwordChanged = (user: { id: string; email: string }) => mail?.({
    to: user.email, subject: `Your ${app.name} password was changed`,
    lines: ["Your password was just changed, and your other devices were signed out.", "If this wasn’t you, reset your password now."],
    button: { text: "Reset password", url: `${app.url}/forgot-password` },
  });
  return betterAuth({
    appName: app.name,
    baseURL: app.url,
    secret,
    database: drizzleAdapter(db, { provider: "pg", schema }),
    emailAndPassword: {
      enabled: true, minPasswordLength: 10, maxPasswordLength: 128,
      resetPasswordTokenExpiresIn: HOUR,
      // Whoever was in the account before has to sign in again.
      revokeSessionsOnPasswordReset: true,
      ...(mail && {
        sendResetPassword: ({ user, token }) => send(user.id, {
          to: user.email, subject: `Reset your ${app.name} password`,
          lines: ["Someone asked to reset the password for this address. The link works once, for one hour.", "If it wasn’t you, ignore this message. Nothing has changed."],
          button: { text: "Choose a new password", url: `${app.url}/reset-password?token=${encodeURIComponent(token)}` },
        }),
        onPasswordReset: async ({ user }) => {
          // The link went to this address, so it's theirs.
          await db.update(schema.user).set({ emailVerified: true }).where(eq(schema.user.id, user.id));
          await passwordChanged(user)?.catch(reportMail);
        },
      }),
    },
    ...(mail && {
      emailVerification: {
        sendOnSignUp: true,
        expiresIn: 24 * HOUR,
        sendVerificationEmail: ({ user, url }) => send(user.id, {
          to: user.email, subject: `Confirm your email for ${app.name}`,
          lines: ["Confirm that this is your address, so you can always get back into your account. The link works for one day.", `If you didn’t sign up for ${app.name}, ignore this message.`],
          button: { text: "Confirm email", url: linkTo(url, "/email-confirmed") },
        }),
      },
    }),
    user: {
      ...(mail && {
        changeEmail: {
          enabled: true,
          // A typo at signup can be fixed right away. A confirmed address changes only through both inboxes.
          updateEmailWithoutVerification: true,
          sendChangeEmailConfirmation: ({ user, newEmail, url }) => send(user.id, {
            to: user.email, subject: `Change your ${app.name} email?`,
            lines: [`Someone in your account asked to change its email to ${newEmail}. If you agree, we’ll send that address a link too.`, "If it wasn’t you, ignore this message and change your password."],
            button: { text: "Yes, change it", url: linkTo(url, "/email-confirmed?next=new-inbox") },
          }),
        },
      }),
      deleteUser: {
        enabled: true,
        beforeDelete: (user) => deleteUnapprovedSubmissions(db, user.id),
      },
    },
    databaseHooks: {
      session: { create: { after: async () => { await sweepExpired(db).catch(() => console.error("Clearing old sign-ins failed.")); } } },
      user: {
        // There are no profile pictures. Without this, someone could store megabytes in that field.
        create: { before: async (user) => ({ data: { ...user, name: cleanName(user.name), image: null } }) },
        update: { before: async (user) => ({ data: { ...user, ...("name" in user && { name: cleanName(user.name) }), ...("image" in user && { image: null }) } }) },
      },
    },
    // Sends messages after the page has its answer, so the wait doesn't show whether an account exists.
    ...(mail && { advanced: { backgroundTasks: { handler: waitUntil } } }),
    // Not used here, and it would let someone try passwords faster than signing in does.
    disabledPaths: ["/verify-password", "/list-sessions"],
    hooks: {
      // By default a recent login is enough to delete an account. Always ask for the password,
      // so an unlocked phone isn't.
      before: createAuthMiddleware(async (ctx) => {
        if (ctx.path === "/delete-user" && !ctx.body?.password) {
          throw new APIError("BAD_REQUEST", { message: "Enter your password to delete your account." });
        }
      }),
      after: createAuthMiddleware(async (ctx) => {
        const user = ctx.context.session?.user;
        if (ctx.path === "/change-password" && user && !(ctx.context.returned instanceof APIError)) await passwordChanged(user)?.catch(reportMail);
      }),
    },
    rateLimit: {
      enabled: true,
      storage: "database",
      window: MINUTE,
      max: 100,
      customRules: {
        "/sign-in/email": { window: MINUTE, max: 8 },
        "/sign-up/email": { window: 10 * MINUTE, max: 5 },
        "/request-password-reset": { window: 10 * MINUTE, max: 5 },
        "/reset-password": { window: MINUTE, max: 5 },
        "/send-verification-email": { window: 10 * MINUTE, max: 5 },
        "/change-email": { window: 10 * MINUTE, max: 5 },
        "/delete-user": { window: MINUTE, max: 5 },
        // It checks the current password, so it could be used to guess it.
        "/change-password": { window: MINUTE, max: 5 },
      },
    },
    telemetry: { enabled: false },
  });
}

let shared: ReturnType<typeof createAuth> | undefined;

/** Created on first use, like the database, so the build needs neither. */
export function getAuth() {
  if (!shared) {
    const secret = process.env.BETTER_AUTH_SECRET;
    if (!secret || secret.length < 32) {
      throw new Error("Set BETTER_AUTH_SECRET in .env to at least 32 random characters. Running `npm run setup` does this for you.");
    }
    shared = createAuth(getDb(), secret, mailMode() === "off" ? null : sendMail);
  }
  return shared;
}
