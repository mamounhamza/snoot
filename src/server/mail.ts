import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { createTransport, type Transporter } from "nodemailer";
import { app } from "@/config/app";

export interface Mail { to: string; subject: string; lines: string[]; button?: { text: string; url: string } }
export type SendMail = (mail: Mail) => Promise<void>;
type Settings = Record<string, string | undefined>;

/**
 * "smtp" sends real email. "folder" saves each message as a file, for work on this computer.
 * "off" is a live site without email settings, where the pages say that email isn't set up.
 */
export function mailMode(settings: Settings = process.env): "smtp" | "folder" | "off" {
  if (settings.SMTP_URL) {
    if (!settings.EMAIL_FROM) throw new Error("Set EMAIL_FROM to the address that messages come from.");
    return "smtp";
  }
  return settings.MAIL_FOLDER || !(settings.DATABASE_URL || settings.VERCEL) ? "folder" : "off";
}

const escape = (text: string) => text.replace(/[&<>"]/g, (sign) => `&#${sign.charCodeAt(0)};`);

export function asText({ lines, button }: Mail): string {
  return [...lines, ...(button ? [`${button.text}:\n${button.url}`] : []), `${app.name}\n${app.url}`].join("\n\n");
}

export function asHtml({ lines, button }: Mail): string {
  const paragraph = (text: string) => `<p style="margin:0 0 16px">${escape(text)}</p>`;
  const link = button && `<p style="margin:24px 0"><a href="${escape(button.url)}" style="display:inline-block;padding:14px 22px;border-radius:14px;background:#1c1410;color:#ffffff;font-weight:bold;text-decoration:none">${escape(button.text)}</a></p>`
    + `<p style="margin:0 0 16px;font-size:14px">If the button doesn’t work, open this link:<br><span style="word-break:break-all">${escape(button.url)}</span></p>`;
  return `<!doctype html><html lang="en"><body style="margin:0;background:#ffffff"><div style="max-width:480px;margin:0 auto;padding:32px 20px;font:16px/1.5 Helvetica,Arial,sans-serif;color:#1c1410">`
    + `<p style="margin:0 0 24px;font-size:28px;font-weight:bold">${escape(app.name)}</p>${lines.map(paragraph).join("")}${link ?? ""}</div></body></html>`;
}

let transport: Transporter | undefined;

export const sendMail: SendMail = async (mail) => {
  const mode = mailMode();
  if (mode === "off") return;
  if (mode === "folder") {
    const folder = path.resolve(/*turbopackIgnore: true*/ process.env.MAIL_FOLDER || "data/mail");
    await mkdir(folder, { recursive: true });
    const file = path.join(/*turbopackIgnore: true*/ folder, `${Date.now()}-${randomUUID().slice(0, 8)}.txt`);
    await writeFile(file, `To: ${mail.to}\nSubject: ${mail.subject}\n\n${asText(mail)}\n`, { mode: 0o600 });
    return;
  }
  transport ??= createTransport(process.env.SMTP_URL, { from: process.env.EMAIL_FROM });
  await transport.sendMail({ to: { name: "", address: mail.to }, subject: mail.subject, text: asText(mail), html: asHtml(mail) });
};
