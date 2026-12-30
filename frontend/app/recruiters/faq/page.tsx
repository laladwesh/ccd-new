import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import { getFaq } from "../../../lib/content";

export const metadata = {
  title: "F.A.Q. for Companies",
  description:
    "Frequently asked questions for companies recruiting at IIT Guwahati through the Centre for Career Development.",
};

export default function RecruitersFaqPage() {
  const faqs = getFaq("recruiters");

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <p className="type-caption">Home / For Recruiters / F.A.Q.</p>
          <h1 className="type-h1" style={{ marginTop: 16, marginBottom: 32 }}>
            F.A.Q. for Companies
          </h1>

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
