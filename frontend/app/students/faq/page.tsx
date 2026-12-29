import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import ToBeConfirmed from "../../../components/ui/ToBeConfirmed";
import { getFaq } from "../../../lib/content";

export const metadata = {
  title: "F.A.Q. for Students — Centre for Career Development, IIT Guwahati",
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
          <div style={{ marginTop: 32 }}>
            <ToBeConfirmed>
              Q7&apos;s question text reproduces a typo in the source (&ldquo;Is is required&rdquo;), kept
              verbatim. The CV Generator link is a third-party personal tool, not otherwise referenced on the
              site — whether it is still endorsed is to be confirmed.
            </ToBeConfirmed>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
