import { CONTACT_EMAIL, ISSUES_URL } from "@/config/app";

/** How to reach us. Issues on GitHub are public, so an email address is better once there is one. */
export function Contact() {
  if (CONTACT_EMAIL) return <>write to <a href={`mailto:${CONTACT_EMAIL}`} className="link">{CONTACT_EMAIL}</a></>;
  return <><a href={ISSUES_URL} className="link">open an issue on GitHub</a>. Issues are public, so leave personal details out</>;
}
