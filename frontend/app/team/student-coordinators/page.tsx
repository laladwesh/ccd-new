import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import ToBeConfirmed from "../../../components/ui/ToBeConfirmed";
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
          <h1 className="type-h1" style={{ marginTop: 16, marginBottom: 16 }}>
            Student Coordinators
          </h1>
          <ToBeConfirmed>This page&apos;s place in the site navigation is to be confirmed.</ToBeConfirmed>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <p className="type-caption" style={{ marginBottom: 32 }}>
            2026–27
          </p>
          {groupOrder.map((group) => {
            const members = byGroup[group];
            if (!members) return null;
            return (
              <div key={group} style={{ marginBottom: 48 }}>
                <h2 className="type-h3" style={{ marginBottom: 16 }}>
                  {group}
                </h2>
                <table>
                  <tbody>
                    {members.map((p) => (
                      <tr key={p.name}>
                        <td>{p.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })}
        </div>
      </section>

      <Footer />
    </>
  );
}
