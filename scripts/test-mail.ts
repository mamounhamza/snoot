/** Sends one test message with the email settings in .env.live: npm run mail:test -- you@example.com */
import { mailMode, sendMail } from "@/server/mail";

const to = process.argv[2];
if (!to?.includes("@")) {
  console.error("Say where to send it: npm run mail:test -- you@example.com");
  process.exit(1);
}
if (mailMode() !== "smtp") {
  console.error("Put SMTP_URL and EMAIL_FROM in .env.live first. .env.example explains both.");
  process.exit(1);
}
await sendMail({ to, subject: "Snoot can send email", lines: ["This is a test. If you can read it, password resets will arrive too."] });
console.log("Sent. Check the inbox, and the spam folder.");
