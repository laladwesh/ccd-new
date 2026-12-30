import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import ToBeConfirmed from "../../../components/ui/ToBeConfirmed";
import TeamCard from "../../../components/ui/TeamCard";
import { getTeamByCategory, groupBy } from "../../../lib/content";

export const metadata = {
  title: "Student Coordinators — Centre for Career Development, IIT Guwahati",
};

const groupOrder = ["Industry Liaison", "Logistics - Operations", "Logistics - Technical", "Training & Skilling"];

export default function StudentCoordinatorsPage() {
  const all = getTeamByCategory("student_coordinator");
  const byGroup = groupBy(all, (p) => p.department ?? "Other");

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <p className="type-caption">Home / Team / Student Coordinators</p>
          <h1 className="type-h1 mt-4 mb-4">
            Student Coordinators
          </h1>
          <ToBeConfirmed>This page&apos;s place in the site navigation is to be confirmed.</ToBeConfirmed>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <p className="type-caption mb-8">
            2026–27
          </p>
          {groupOrder.map((group) => {
            const members = byGroup[group];
            if (!members) return null;
            return (
              <div key={group} className="mb-12">
                <h2 className="type-h3 mb-4">
                  {group}
                </h2>
                <div className="team-card-grid">
                  {members.map((p) => (
                    <TeamCard key={p.name} name={p.name} lines={[p.role]} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <Footer />
    </>
  );
}
