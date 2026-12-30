import { ChevronRight } from "lucide-react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import { withBase } from "../../lib/basePath";

export const metadata = {
  title: "Procedures",
  description: "Placement and internship procedures followed by the Centre for Career Development, IIT Guwahati.",
};

const procedures = [
  {
    label: "Placement Procedure",
    href: "/placement-procedure",
    description: "A step-by-step walkthrough of how campus placements are coordinated, from a company first reaching out through to the final offer letter.",
  },
  {
    label: "Internship Procedure",
    href: "/students/internship-procedure",
    description: "How internships are coordinated end-to-end — largely the same process as placements, adapted for internship timelines and stipends.",
  },
];

export default function ProceduresPage() {
  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <p className="type-caption">Home / Procedures</p>
          <h1 className="type-h1 mt-4">Procedures</h1>
          <p className="type-lead mt-6">
            Step-by-step walkthroughs for how CCD coordinates placements and internships.
          </p>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <div className="resource-grid">
            {procedures.map((p, i) => (
              <div className="resource-card" key={p.href}>
                <span className="resource-card-n">{String(i + 1).padStart(2, "0")}</span>
                <a href={withBase(p.href)} className="resource-row-link">
                  <h2 className="type-h3 mb-0">{p.label}</h2>
                  <ChevronRight size={20} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <p className="type-body mt-3 resource-card-body">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
