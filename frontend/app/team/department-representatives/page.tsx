import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import TeamCard from "../../../components/ui/TeamCard";
import { getTeamByCategory } from "../../../lib/content";

export const metadata = {
  title: "Department Representatives",
  description: "Department Placement Representatives of the Centre for Career Development, IIT Guwahati.",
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
        </div>
      </section>

      <Footer />
    </>
  );
}
