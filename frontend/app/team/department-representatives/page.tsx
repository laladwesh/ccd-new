import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import ToBeConfirmed from "../../../components/ui/ToBeConfirmed";
import TeamCard from "../../../components/ui/TeamCard";
import { getTeamByCategory } from "../../../lib/content";

export const metadata = {
  title: "Department Representatives — Centre for Career Development, IIT Guwahati",
};

export default function DepartmentRepresentativesPage() {
  const reps = getTeamByCategory("department_representative");

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <p className="type-caption">Home / Team / Department Representatives</p>
          <h1 className="type-h1 mt-4 mb-4">
            Department Placement Representatives
          </h1>
          <ToBeConfirmed>This page&apos;s place in the site navigation is to be confirmed.</ToBeConfirmed>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <div className="team-card-grid">
            {reps.map((p, i) => (
              <TeamCard
                key={`${p.name}-${i}`}
                name={p.name}
                lines={[p.programme, p.specialisation ?? "—"]}
              />
            ))}
          </div>
          <div className="mt-4">
            <ToBeConfirmed>
              Rows for &ldquo;Samual&rdquo; and &ldquo;Gaurav&rdquo; show a first name only in the source — their
              surnames are to be confirmed, not guessed.
            </ToBeConfirmed>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
