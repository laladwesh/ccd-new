import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import { getFaq } from "../../../lib/content";

export const metadata = {
  title: "F.A.Q. for Students",
  description:
    "Frequently asked questions for students about placements and internships at IIT Guwahati's Centre for Career Development.",
};

export default function StudentsFaqPage() {
  const faqs = getFaq("students");

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <p className="type-caption">Home / For Students / F.A.Q.</p>
          <h1 className="type-h1" style={{ marginTop: 16 }}>
            Frequently Asked Questions
          </h1>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <div className="ruled-list">
            {faqs.map((f, i) => (
              <details key={i} className="row" style={{ display: "block" }}>
                <summary className="type-h3" style={{ cursor: "pointer" }}>
                  {f.question}
                </summary>
                <p className="type-body" style={{ marginTop: 16, whiteSpace: "pre-line" }}>
                  {f.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
