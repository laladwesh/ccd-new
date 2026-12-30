import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import { getProcedureSteps } from "../../lib/content";
import { withBase } from "../../lib/basePath";

export const metadata = {
  title: "Placement Procedure",
  description:
    "Step-by-step placement procedure followed by the Centre for Career Development, IIT Guwahati, from registration to offer.",
};

const relatedLinks = [
  { label: "Placement Brochures", href: "/documents/brochures" },
  { label: "Placement Policies", href: "/documents/policies" },
  { label: "Placement Reports", href: "/documents/reports" },
];

export default function PlacementProcedurePage() {
  const steps = getProcedureSteps();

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
          <p className="type-caption">Home / Placement Procedure</p>
          <h1 className="type-h1" style={{ marginTop: 16 }}>
            Placement Procedure
          </h1>
          <div className="resource-row-chips" style={{ marginTop: 24 }}>
            {relatedLinks.map((link) => (
              <a key={link.label} href={withBase(link.href)} className="resource-row-chip">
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
