import { ChevronRight } from "lucide-react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import { withBase } from "../../lib/basePath";

export const metadata = {
  title: "Documents",
  description:
    "Placement reports, brochures, and policy documents published by the Centre for Career Development, IIT Guwahati.",
};

const sections = [
  { label: "Placement Reports", href: "/documents/reports", description: "9 placement report PDFs, 2003–2026." },
  { label: "Brochures", href: "/documents/brochures", description: "Overall and department/school brochures." },
  { label: "Policies & Forms", href: "/documents/policies", description: "Placement and internship policies, and forms." },
];

export default function DocumentsHubPage() {
  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <h1 className="type-h1">Documents</h1>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <div className="ruled-list">
            {sections.map((s, i) => (
              <div className="row" key={s.href}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <a href={withBase(s.href)} className="type-h3" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    {s.label}
                    <ChevronRight size={20} strokeWidth={1.5} className="icon-interactive" aria-hidden="true" />
                  </a>
                  <p className="type-body" style={{ marginTop: 8 }}>
                    {s.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
