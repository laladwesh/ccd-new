import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import { getInternshipProcedureSteps } from "../../../lib/content";
import { withBase } from "../../../lib/basePath";

export const metadata = {
  title: "Internship Procedure",
  description:
    "Step-by-step internship procedure followed by the Centre for Career Development, IIT Guwahati.",
};

const relatedLinks = [
  { label: "Internship Policies", href: "/documents/policies", external: false },
  { label: "Internship NOC Form", href: "/assets/docs/forms/Internship_NOC.pdf", external: true },
  { label: "Internship Portal", href: "https://iitg.ac.in/intern/auth/login", external: true },
];

export default function InternshipProcedurePage() {
  const steps = getInternshipProcedureSteps();

  function renderText(text: string, links?: Array<{ label: string; href: string }>) {
    if (!links || links.length === 0) return text;
    const parts: Array<string | ReactNode> = [];
    let remaining = text;
    links.forEach((link, i) => {
      const idx = remaining.indexOf(link.label);
      if (idx === -1) {
        parts.push(remaining);
        remaining = "";
        return;
      }
      parts.push(remaining.slice(0, idx));
      parts.push(
        <a key={i} href={withBase(link.href)}>
          {link.label}
        </a>
      );
      remaining = remaining.slice(idx + link.label.length);
    });
    parts.push(remaining);
    return parts;
  }

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <p className="type-caption">Home / Students / Internship Procedure</p>
          <h1 className="type-h1" style={{ marginTop: 16 }}>
            Internship Procedure
          </h1>
          <p className="type-body" style={{ marginTop: 16, maxWidth: "72ch" }}>
            The internship process at CCD closely mirrors the placement process, with the same coordination
            between companies, student coordinators, and CCD — adjusted for internship timelines, stipends,
            and durations rather than full-time offers.
          </p>
          <div className="resource-row-chips" style={{ marginTop: 24 }}>
            {relatedLinks.map((link) => (
              <a
                key={link.label}
                href={withBase(link.href)}
                className="resource-row-chip"
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer" : undefined}
              >
                {link.label}
                <ChevronRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <div className="ruled-list">
            {steps.map((s) => (
              <div className="row" key={s.step}>
                <span className="n">{String(s.step).padStart(2, "0")}</span>
                <p className="type-body">{renderText(s.text, s.links)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
