# contact_us.html

Source URL: https://iitg.ac.in/ccd/contact_us.html

## 1. Title / meta
- Title: "Team & Contact - CCD, IIT Guwahati"

## 2. Headings
- H2: "Contact Us" (eyebrow text above it: "For Companies")

## 3. Body content (verbatim)

### Official address (THE canonical postal address for footer/contact — use this exact text)
> Office of the Centre for Career Development,
> Indian Institute of Technology Guwahati,
> Assam, India - 781039

### Phone
+91-361-258-2175

### Email (all four, with their stated purpose)
- ccd@iitg.ac.in — "(CCD office)"
- placement@iitg.ac.in — "(Placements)"
- internship@iitg.ac.in — "(Internships)"
- tpo@iitg.ac.in — "(Training & Placement Officer)"

### Contact form fields (functional form — a Bootstrap Studio "form to email" widget, `data-bss-recipient` attribute present, meaning submissions are emailed via a third-party form backend, not a custom server endpoint)
- Company Name (text, required) — name="company_name"
- Your Name (text, required) — name="name"
- Your Designation (text, required) — name="designation"
- Your Phone Number (text, required, minlength 10, maxlength 15, placeholder "+91 123456789") — name="phone"
- Your Email (type=email, required, has a very long RFC-2822-style pattern regex attribute) — name="email"
- Message (textarea, required, 6 rows) — name="message"
- Submit button: "Send"
- Form subject line (hidden attribute): "Mail from CCD Website contact form"
- Form recipient (hidden attribute, opaque ID): `data-bss-recipient="1d6d950439010aac8a3be063e752173c"` — this is a Bootstrap Studio form-widget recipient token, not a visible email address. **FLAG: the redesign must either replicate this exact third-party form-submission mechanism (if the CCD team still controls that Bootstrap Studio account) or replace it with a new working form backend — confirm with CCD staff which email address(es) should actually receive these submissions (likely one of the 4 above) before building the new contact form.**

## 4. Links
Standard nav/footer boilerplate; no additional unique links beside the 4 mailto: addresses.

## 9. Flags / issues
- The contact form currently depends on an opaque third-party ("Bootstrap Studio") email-forwarding token with no visible destination address — this is a "needs confirmation" item: we cannot invent which email submissions should go to; ask CCD/web team to confirm (most likely `placement@iitg.ac.in` or `ccd@iitg.ac.in`), or confirm whether that Bootstrap Studio account is still active/owned by CCD.
- This page gives the one authoritative postal address and the full 4-address email list for the whole site — use this content as the single source of truth for footer/contact info; do not invent additional contact details.
