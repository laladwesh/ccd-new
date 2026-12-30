"use client";

import Script from "next/script";
import { withBase } from "../../lib/basePath";

// Reuses the exact Bootstrap Studio "Smart Forms" integration the old site
// already depends on — same recipient token, same subject, same field names
// — rather than a new backend, since this token's destination is already
// configured and working (confirmed by a real test send from the live site).
// The script (public/assets/js/smart-forms.min.js, copied verbatim from the
// old site) listens for submit events on any `form[data-bss-recipient]` on
// the page and handles the rest itself (reCAPTCHA modal, POST, confirmation).
const RECIPIENT_TOKEN = "1d6d950439010aac8a3be063e752173c";

export default function SmartContactForm() {
  return (
    <>
      <Script src={withBase("/assets/js/smart-forms.min.js")} strategy="afterInteractive" />
      <form
        data-bss-recipient={RECIPIENT_TOKEN}
        data-bss-subject="Mail from CCD Website contact form"
        style={{ display: "grid", gap: 16, maxWidth: 560 }}
      >
        <label className="type-caption" style={{ display: "block" }}>
          Company Name
          <input
            name="company_name"
            type="text"
            required
            style={{ width: "100%", marginTop: 8, minHeight: 44 }}
          />
        </label>
        <label className="type-caption" style={{ display: "block" }}>
          Your Name
          <input name="name" type="text" required style={{ width: "100%", marginTop: 8, minHeight: 44 }} />
        </label>
        <label className="type-caption" style={{ display: "block" }}>
          Your Designation
          <input
            name="designation"
            type="text"
            required
            style={{ width: "100%", marginTop: 8, minHeight: 44 }}
          />
        </label>
        <label className="type-caption" style={{ display: "block" }}>
          Your Phone Number
          <input
            name="phone"
            type="tel"
            required
            minLength={10}
            maxLength={15}
            style={{ width: "100%", marginTop: 8, minHeight: 44 }}
          />
        </label>
        <label className="type-caption" style={{ display: "block" }}>
          Your Email
          <input name="email" type="email" required style={{ width: "100%", marginTop: 8, minHeight: 44 }} />
        </label>
        <label className="type-caption" style={{ display: "block" }}>
          Message
          <textarea name="message" required rows={6} style={{ width: "100%", marginTop: 8 }} />
        </label>
        <button type="submit" className="btn btn-primary" style={{ justifySelf: "start" }}>
          Send
        </button>
      </form>
    </>
  );
}
