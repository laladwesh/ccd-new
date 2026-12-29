import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import PersonPhoto from "../../../components/ui/PersonPhoto";
import { getTeamByCategory } from "../../../lib/content";

export const metadata = {
  title: "Leadership — Centre for Career Development, IIT Guwahati",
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
          <h1 className="type-h1" style={{ marginTop: 16 }}>
            Leadership
          </h1>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 16 }}>
            Head of Centre
          </h2>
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
          <h2 className="type-h2" style={{ marginBottom: 32 }}>
            Former Heads
          </h2>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Department</th>
                <th>Tenure</th>
              </tr>
            </thead>
            <tbody>
              {formerHeads.map((p) => {
                const tenureMatch = p.role?.match(/tenure: (.+)\)/);
                return (
                  <tr key={p.name}>
                    <td>{p.name}</td>
                    <td>{p.department}</td>
                    <td className="tabular-nums">{tenureMatch ? tenureMatch[1] : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <Footer />
    </>
  );
}
