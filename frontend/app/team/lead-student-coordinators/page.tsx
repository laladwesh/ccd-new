import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import ToBeConfirmed from "../../../components/ui/ToBeConfirmed";
import TeamCard from "../../../components/ui/TeamCard";
import ArchivePersonCard from "../../../components/ui/ArchivePersonCard";
import { getTeamByCategory, groupBy } from "../../../lib/content";

export const metadata = {
  title: "Lead Student Coordinators",
  description: "Current and past Lead Student Coordinators of the Centre for Career Development, IIT Guwahati.",
};

const archiveOrder = ["25-26", "24-25", "23-24", "22-23", "21-22", "20-21"];

export default function LeadStudentCoordinatorsPage() {
  const all = getTeamByCategory("lead_student_coordinator");
  const current = all.filter((p) => p.active);
  const archived = all.filter((p) => !p.active);

  const currentByGroup = groupBy(current, (p) => p.department ?? "Other");
  const archivedByCohort = groupBy(archived, (p) => p.cohortYear ?? "Unknown");

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <p className="type-caption">Home / Team / Lead Student Coordinators</p>
          <h1 className="type-h1 mt-4">
            Lead Student Coordinators
          </h1>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <p className="type-caption mb-8">
            Current cohort, 2026–27
          </p>
          {Object.entries(currentByGroup).map(([group, members]) => (
            <div key={group} className="mb-12">
              <h2 className="type-h3 mb-4">
                {group}
              </h2>
              <div className="team-card-grid">
                {members.map((p) => (
                  <TeamCard key={p.name} name={p.name} lines={[p.role, p.department]} photoAsset={p.photoAsset} showPhotoSlot />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="type-h2 mb-4">
            Previous Lead Student Coordinators
          </h2>
          <p className="type-body mb-8">
            Past cohorts, 2020–2026, shown by year.
          </p>
          {archiveOrder.map((year) => {
            const members = archivedByCohort[year];
            if (!members) return null;
            const flagged = members.find((m) => m.openItem);
            return (
              <div key={year} className="mb-12">
                <h3 className="type-h3 mb-4">
                  {year}
                </h3>
                <div className="archive-person-grid">
                  {members.map((p) => (
                    <ArchivePersonCard key={p.name} name={p.name} photoAsset={p.photoAsset} />
                  ))}
                </div>
                {flagged && (
                  <div className="mt-4">
                    <ToBeConfirmed>{flagged.openItem}</ToBeConfirmed>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <Footer />
    </>
  );
}
