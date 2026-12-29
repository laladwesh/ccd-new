import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import ToBeConfirmed from "../../../components/ui/ToBeConfirmed";
import PersonPhoto from "../../../components/ui/PersonPhoto";
import { getTeamByCategory, groupBy } from "../../../lib/content";

export const metadata = {
  title: "Lead Student Coordinators — Centre for Career Development, IIT Guwahati",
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
          <h1 className="type-h1" style={{ marginTop: 16 }}>
            Lead Student Coordinators
          </h1>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <p className="type-caption" style={{ marginBottom: 32 }}>
            Current cohort, 2026–27
          </p>
          {Object.entries(currentByGroup).map(([group, members]) => (
            <div key={group} style={{ marginBottom: 48 }}>
              <h2 className="type-h3" style={{ marginBottom: 16 }}>
                {group}
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 24 }}>
                {members.map((p) => (
                  <div key={p.name}>
                    <PersonPhoto src={p.photoAsset} alt={p.name} />
                    <p className="type-caption" style={{ marginTop: 8, fontWeight: 600 }}>{p.name}</p>
                    <p className="type-caption" style={{ color: "var(--color-muted)" }}>{p.role}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 16 }}>
            Previous Lead Student Coordinators
          </h2>
          <p className="type-body" style={{ marginBottom: 32 }}>
            Past cohorts, 2020–2026, shown by year.
          </p>
          {archiveOrder.map((year) => {
            const members = archivedByCohort[year];
            if (!members) return null;
            const flagged = members.find((m) => m.openItem);
            return (
              <div key={year} style={{ marginBottom: 48 }}>
                <h3 className="type-h3" style={{ marginBottom: 16 }}>
                  {year}
                </h3>
                <table>
                  <tbody>
                    {members.map((p) => (
                      <tr key={p.name}>
                        <td>{p.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {flagged && (
                  <div style={{ marginTop: 16 }}>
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
