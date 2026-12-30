import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import TeamCard from "../../../components/ui/TeamCard";
import { getTeamByCategory } from "../../../lib/content";

export const metadata = {
  title: "Leadership",
  description: "Head of Centre and former Heads of the Centre for Career Development, IIT Guwahati.",
};

export default function LeadershipPage() {
  const head = getTeamByCategory("head")[0];
  const formerHeads = getTeamByCategory("former_head");

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <p className="type-caption">Home / Team / Leadership</p>
          <h1 className="type-h1 mt-4">
            Leadership
          </h1>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <h2 className="type-h2 mb-8">
            Head of Centre
          </h2>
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
          <h2 className="type-h2 mb-8">
            Former Heads
          </h2>
          <div className="team-card-grid">
            {formerHeads.map((p) => {
              const tenureMatch = p.role?.match(/tenure: (.+)\)/);
              return (
                <TeamCard
                  key={p.name}
                  name={p.name}
                  lines={[p.department, tenureMatch ? tenureMatch[1] : null]}
                  photoAsset={p.photoAsset}
                  showPhotoSlot
                />
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
