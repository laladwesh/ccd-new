import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import ToBeConfirmed from "../../../components/ui/ToBeConfirmed";
import { getEligibility } from "../../../lib/content";

export const metadata = {
  title: "Eligibility & Instructions — Centre for Career Development, IIT Guwahati",
};

export default function EligibilityPage() {
  const eligibility = getEligibility();

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <p className="type-caption">For Students</p>
          <h1 className="type-h1" style={{ marginTop: 16, marginBottom: 32 }}>
            {eligibility.title}
          </h1>

          <div className="ruled-list">
            {eligibility.rules.map((rule, i) => (
              <div className="row" key={i}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <p className="type-body">{rule}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 32 }}>
            <ToBeConfirmed>
              This page&apos;s place in the site navigation is to be confirmed — on the source site it was not
              linked from the header, sidebar, or footer, and was reachable only from a button on the For
              Students page.
            </ToBeConfirmed>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
