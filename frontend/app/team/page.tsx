import { ChevronRight } from "lucide-react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import PersonPhoto from "../../components/ui/PersonPhoto";
import { getTeamByCategory } from "../../lib/content";

export const metadata = {
  title: "Team — Centre for Career Development, IIT Guwahati",
};

const linkOnlySections = [
  {
    label: "Student Coordinators",
    href: "/team/student-coordinators",
    description: "The broader student coordinator team.",
  },
  {
    label: "Department Representatives",
    href: "/team/department-representatives",
    description: "Placement representatives by department and programme.",
  },
];

export default function TeamHubPage() {
  const head = getTeamByCategory("head")[0];
  const facultyCoordinators = getTeamByCategory("faculty_coordinator").filter((p) => p.active && p.coordinatorId);
  const lscCurrent = getTeamByCategory("lead_student_coordinator").filter((p) => p.active);
  const ptos = getTeamByCategory("placement_training_officer");
  const adminStaff = getTeamByCategory("administrative_staff");

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <h1 className="type-h1">Team</h1>
          <p className="type-lead" style={{ marginTop: 24 }}>
            The people of the Centre for Career Development, IIT Guwahati.
          </p>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <a href="/team/leadership" className="type-h2" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 32 }}>
            Head of Centre
            <ChevronRight size={24} strokeWidth={1.5} className="icon-interactive" aria-hidden="true" />
          </a>
          <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
            <PersonPhoto src={head.photoAsset} alt={head.name} />
            <div>
              <p className="type-body" style={{ fontWeight: 600 }}>{head.name}</p>
              <p className="type-body">{head.role}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <a href="/team/faculty-coordinators" className="type-h2" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 32 }}>
            Faculty Coordinators
            <ChevronRight size={24} strokeWidth={1.5} className="icon-interactive" aria-hidden="true" />
          </a>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {facultyCoordinators.map((p, i) => (
                <tr key={`${p.name}-${i}`}>
                  <td>{p.name}</td>
                  <td>{p.role}</td>
                  <td className="type-caption">Email to be confirmed</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <a href="/team/lead-student-coordinators" className="type-h2" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 32 }}>
            Lead Student Coordinators 2026–27
            <ChevronRight size={24} strokeWidth={1.5} className="icon-interactive" aria-hidden="true" />
          </a>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 24 }}>
            {lscCurrent.map((p) => (
              <div key={p.name}>
                <PersonPhoto src={p.photoAsset} alt={p.name} />
                <p className="type-caption" style={{ marginTop: 8, fontWeight: 600 }}>{p.name}</p>
                <p className="type-caption" style={{ color: "var(--color-muted)" }}>{p.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="ruled-list">
            {linkOnlySections.map((s, i) => (
              <div className="row" key={s.href}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <a href={s.href} className="type-h3" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    {s.label}
                    <ChevronRight size={20} strokeWidth={1.5} className="icon-interactive" aria-hidden="true" />
                  </a>
                  <p className="type-body" style={{ marginTop: 8 }}>
                    {s.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 32 }}>
            Placement &amp; Training Officers
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 24 }}>
            {ptos.map((p) => (
              <div key={p.name}>
                <PersonPhoto src={p.photoAsset} alt={p.name} />
                <p className="type-caption" style={{ marginTop: 8, fontWeight: 600 }}>{p.name}</p>
                <p className="type-caption" style={{ color: "var(--color-muted)" }}>{p.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="administrative-staff">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 32 }}>
            Administrative Staff
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 24 }}>
            {adminStaff.map((p) => (
              <div key={p.name}>
                <PersonPhoto src={p.photoAsset} alt={p.name} />
                <p className="type-caption" style={{ marginTop: 8, fontWeight: 600 }}>{p.name}</p>
                <p className="type-caption" style={{ color: "var(--color-muted)" }}>{p.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
