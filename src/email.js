import { profile } from "./data.js";

/** Prepare a visitor's draft without sending it to an unconfigured third party. */
export function buildEmailHref({ name, email, subject, message }) {
  const body = `${message.trim()}\n\nFrom: ${name.trim()}\nReply to: ${email.trim()}`;
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(body)}`;
}
