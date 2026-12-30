import { Mail, MapPin, Phone } from "lucide-react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import SmartContactForm from "../../components/sections/SmartContactForm";
import { getContact } from "../../lib/content";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact the Centre for Career Development, IIT Guwahati — office address, phone, email contacts, and a message form for recruiters and students.",
};

export default function ContactPage() {
  const contact = getContact();

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <p className="type-caption">{contact.eyebrow}</p>
          <h1 className="type-h1" style={{ marginTop: 16, marginBottom: 32 }}>
            {contact.title}
          </h1>

          <div className="contact-row" style={{ alignItems: "flex-start" }}>
            <MapPin size={20} strokeWidth={1.5} className="icon-muted" aria-hidden="true" style={{ marginTop: 2 }} />
            <p className="type-body">
              {contact.address.map((line, i) => (
                <span key={i}>
                  {line}
                  <br />
                </span>
              ))}
            </p>
          </div>

          <p className="contact-row type-body" style={{ marginTop: 16 }}>
            <Phone size={20} strokeWidth={1.5} className="icon-muted" aria-hidden="true" />
            {contact.phone}
          </p>

          <div style={{ marginTop: 16 }}>
            {contact.emails.map((e) => (
              <p className="contact-row type-body" key={e.address}>
                <Mail size={20} strokeWidth={1.5} className="icon-muted" aria-hidden="true" />
                <a href={`mailto:${e.address}`}>{e.address}</a>
                <span className="type-caption" style={{ color: "var(--color-muted)" }}>
                  ({e.purpose})
                </span>
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 32 }}>
            Send a Message
          </h2>
          <SmartContactForm />
        </div>
      </section>

      <Footer />
    </>
  );
}
