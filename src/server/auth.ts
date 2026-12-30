import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { app } from "@/config/app";
import { getDb, type Database } from "@/db/client";
import * as schema from "@/db/schema";
import { deleteUnapprovedSubmissions } from "./account";

const MINUTE = 60;
export const NAME_MAX = 40;

/** The name appears on public profiles and shared images, so its length is limited. */
function cleanName(name: unknown): string {
  const trimmed = typeof name === "string" ? name.trim() : "";
  if (!trimmed || trimmed.length > NAME_MAX) {
    throw new APIError("BAD_REQUEST", { message: `Enter a name of up to ${NAME_MAX} characters.` });
  }
  return trimmed;
}

export function createAuth(db: Database, secret: string) {
  return betterAuth({
    appName: app.name,
    baseURL: app.url,
    secret,
    database: drizzleAdapter(db, { provider: "pg", schema }),
    emailAndPassword: { enabled: true, minPasswordLength: 10, maxPasswordLength: 128 },
    user: {
      deleteUser: {
        enabled: true,
        beforeDelete: (user) => deleteUnapprovedSubmissions(db, user.id),
      },
    },
    databaseHooks: {
      user: {
        // There are no profile pictures. Without this, someone could store megabytes in that field.
        create: { before: async (user) => ({ data: { ...user, name: cleanName(user.name), image: null } }) },
        update: { before: async (user) => ({ data: { ...user, ...("name" in user && { name: cleanName(user.name) }), ...("image" in user && { image: null }) } }) },
      },
    },
    // Not used here, and it would let someone try passwords faster than signing in does.
    disabledPaths: ["/verify-password"],
    hooks: {
      // By default a recent login is enough to delete an account. Always ask for the password,
      // so an unlocked phone isn't.
      before: createAuthMiddleware(async (ctx) => {
        if (ctx.path === "/delete-user" && !ctx.body?.password) {
          throw new APIError("BAD_REQUEST", { message: "Enter your password to delete your account." });
        }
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
    shared = createAuth(getDb(), secret);
  }
  return shared;
}
