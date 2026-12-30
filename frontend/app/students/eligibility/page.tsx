import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import { getEligibility } from "../../../lib/content";

export const metadata = {
  title: "Eligibility & Instructions",
  description:
    "Eligibility criteria and instructions for students registering for placements and internships at IIT Guwahati.",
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

        </div>
      </section>

      <Footer />
    </>
  );
}
