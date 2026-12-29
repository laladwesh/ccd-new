import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import ToBeConfirmed from "../../../components/ui/ToBeConfirmed";
import { getTeamByCategory } from "../../../lib/content";

export const metadata = {
  title: "Faculty Coordinators — Centre for Career Development, IIT Guwahati",
};

export default function FacultyCoordinatorsPage() {
  const all = getTeamByCategory("faculty_coordinator");
  const overall = all.filter((p) => p.coordinatorId);
  const departmentLevel = all.filter((p) => !p.coordinatorId);

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <p className="type-caption">Home / Team / Faculty Coordinators</p>
          <h1 className="type-h1" style={{ marginTop: 16 }}>
            Faculty Coordinators
          </h1>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 32 }}>
            Overall Faculty Coordinators
          </h2>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {overall.map((p) => (
                <tr key={p.name}>
                  <td>{p.name}</td>
                  <td>{p.role}</td>
                  <td className="type-caption">Email to be confirmed</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="type-caption" style={{ marginTop: 16, color: "var(--color-muted)" }}>
            The fc1/fc2/fc3 coordinator mapping above (Thummer / Panda / Aariya Sen) was confirmed by CCD.
            A different mapping shown on the Industry Conclave page is not correct.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 32 }}>
            Department Faculty Coordinators
          </h2>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Department</th>
              </tr>
            </thead>
            <tbody>
              {departmentLevel.map((p, i) => (
                <tr key={`${p.name}-${p.department}-${i}`}>
                  <td>{p.name}</td>
                  <td>{p.department}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginTop: 16 }}>
            <ToBeConfirmed>
              Dr. Biranchi Panda appears under more than one role and department on the source pages — whether
              this is one person holding multiple roles, or a data entry duplication, is to be confirmed.
            </ToBeConfirmed>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
