import { ChevronRight } from "lucide-react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import TeamCard from "../../components/ui/TeamCard";
import { getTeamByCategory } from "../../lib/content";
import { withBase } from "../../lib/basePath";

export const metadata = {
  title: "Team",
  description:
    "The people of the Centre for Career Development, IIT Guwahati — leadership, faculty and student coordinators, and administrative staff.",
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
          <hr className="accent-rule mt-6" />
          <p className="type-lead mt-6">
            The people of the Centre for Career Development, IIT Guwahati.
          </p>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <a href={withBase("/team/leadership")} className="section-link type-h2">
            Head of Centre
            <ChevronRight size={24} strokeWidth={1.5} aria-hidden="true" />
          </a>
          <div className="team-card-grid">
            <TeamCard
              name={head.name}
              lines={[head.role]}
              photoAsset={head.photoAsset}
              showPhotoSlot
              email={head.email}
              phone={head.phone}
              homepage={head.homepage}
              linkedin={head.linkedin}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <a href={withBase("/team/faculty-coordinators")} className="section-link type-h2">
            Faculty Coordinators
            <ChevronRight size={24} strokeWidth={1.5} aria-hidden="true" />
          </a>
          <div className="team-card-grid">
            {facultyCoordinators.map((p, i) => (
              <TeamCard
                key={`${p.name}-${i}`}
                name={p.name}
                lines={[p.role]}
                photoAsset={p.photoAsset}
                showPhotoSlot={!!p.photoAsset}
                email={p.email}
                phone={p.phone}
                homepage={p.homepage}
                linkedin={p.linkedin}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <a href={withBase("/team/lead-student-coordinators")} className="section-link type-h2">
            Lead Student Coordinators 2026–27
            <ChevronRight size={24} strokeWidth={1.5} aria-hidden="true" />
          </a>
          <div className="team-card-grid">
            {lscCurrent.map((p) => (
              <TeamCard
                key={p.name}
                name={p.name}
                lines={[p.role, p.department]}
                photoAsset={p.photoAsset}
                showPhotoSlot
                phone={p.phone}
                linkedin={p.linkedin}
              />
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
                  <a href={withBase(s.href)} className="section-link type-h3 mb-0">
                    {s.label}
                    <ChevronRight size={20} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                  <p className="type-body mt-2">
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
          <h2 className="type-h2 mb-8">
            Placement &amp; Training Officers
          </h2>
          <div className="team-card-grid">
            {ptos.map((p) => (
              <TeamCard
                key={p.name}
                name={p.name}
                lines={[p.role]}
                photoAsset={p.photoAsset}
                showPhotoSlot
                email={p.email}
                phone={p.phone}
                linkedin={p.linkedin}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="administrative-staff">
        <div className="container">
          <h2 className="type-h2 mb-8">
            Administrative Staff
          </h2>
          <div className="team-card-grid team-card-grid--loose">
            {adminStaff.filter((p) => p.role !== "Technical Staff").map((p) => (
              <TeamCard
                key={p.name}
                name={p.name}
                lines={[p.role]}
                photoAsset={p.photoAsset}
                showPhotoSlot
                email={p.email}
                phone={p.phone}
              />
            ))}
          </div>
          <div className="team-card-grid team-card-grid--loose mt-8">
            {adminStaff.filter((p) => p.role === "Technical Staff").map((p) => (
              <TeamCard
                key={p.name}
                name={p.name}
                lines={[p.role]}
                photoAsset={p.photoAsset}
                showPhotoSlot
                email={p.email}
                phone={p.phone}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
