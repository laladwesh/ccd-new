import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import TeamCard from "../../../components/ui/TeamCard";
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
          <h1 className="type-h1 mt-4">
            Faculty Coordinators
          </h1>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <h2 className="type-h2 mb-8">
            Overall Faculty Coordinators
          </h2>
          <div className="team-card-grid">
            {overall.map((p) => (
              <TeamCard
                key={p.name}
                name={p.name}
                lines={[p.role]}
                photoAsset={p.photoAsset}
                showPhotoSlot
                email={p.email}
                phone={p.phone}
                homepage={p.homepage}
                linkedin={p.linkedin}
              />
            ))}
          </div>
          <p className="type-caption text-muted mt-4">
            The fc1/fc2/fc3 coordinator mapping above (Thummer / Panda / Aariya Sen) was confirmed by CCD.
            A different mapping shown on the Industry Conclave page is not correct.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="type-h2 mb-8">
            Department Faculty Coordinators
          </h2>
          <div className="team-card-grid">
            {departmentLevel.map((p, i) => (
              <TeamCard key={`${p.name}-${p.department}-${i}`} name={p.name} lines={[p.department]} />
            ))}
          </div>
          <div className="mt-4">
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
