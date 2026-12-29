import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import ToBeConfirmed from "../../../components/ui/ToBeConfirmed";
import { getEvent, getIndustryConclave2026Detail } from "../../../lib/content";

export const metadata = {
  title: "Industry Conclave 2026 — Centre for Career Development, IIT Guwahati",
};

export default function IndustryConclave2026Page() {
  const event = getEvent("industry-conclave-2026");
  const detail = getIndustryConclave2026Detail();

  if (!event) return null;

  return (
    <>
      <Header />

      <section className="section">
        <div className="container event-entry">
          <span className="type-label status">Archive Record</span>
          <p className="type-caption" style={{ marginTop: 16 }}>{detail.tagline}</p>
          <h1 className="type-h1" style={{ marginTop: 8 }}>{event.title}</h1>
          <p className="type-caption" style={{ marginTop: 16 }}>
            Held <time className="tabular-nums">{event.dateDisplay}</time> · {event.venue}
          </p>
          {event.twoDayWordingStatus && (
            <div style={{ marginTop: 16 }}>
              <ToBeConfirmed>{event.twoDayWordingStatus.replace(/^to be confirmed\s*—\s*/i, "")}</ToBeConfirmed>
            </div>
          )}
          <div style={{ marginTop: 16 }}>
            <ToBeConfirmed>{detail.dateStatusNote}</ToBeConfirmed>
          </div>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 16 }}>Overview</h2>
          {detail.overviewParagraphs.map((p, i) => (
            <p className="type-body" key={i} style={{ marginTop: i === 0 ? 0 : 16 }}>{p}</p>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 32 }}>Who Should Participate</h2>
          <div className="ruled-list">
            {detail.whoShouldParticipate.map((item, i) => (
              <div className="row" key={i}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="type-body" style={{ fontWeight: 600 }}>{item.title}</p>
                  <p className="type-body" style={{ marginTop: 8 }}>{item.subtext}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 32 }}>Schedule — {detail.scheduleDateLabel}</h2>
          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>Event</th>
                <th>Venue</th>
              </tr>
            </thead>
            <tbody>
              {detail.schedule.map((row, i) => (
                <tr key={i}>
                  <td className="tabular-nums">{row.time}</td>
                  <td>
                    {row.event}
                    {row.panelists && (
                      <p className="type-caption" style={{ marginTop: 8, color: "var(--color-muted)" }}>
                        Panelists: {row.panelists}
                      </p>
                    )}
                  </td>
                  <td>{row.venue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 16 }}>Breakout Session</h2>
          <p className="type-body">{detail.breakoutSession.description}</p>
          <ul style={{ marginTop: 16 }}>
            {detail.breakoutSession.bullets.map((b, i) => (
              <li className="type-body" key={i}>{b}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 32 }}>Organizing Team</h2>
          <h3 className="type-h3" style={{ marginBottom: 16 }}>Faculty Team</h3>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {detail.organizingTeamFaculty.map((p) => (
                <tr key={p.name}>
                  <td>{p.name}</td>
                  <td>{p.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginTop: 16 }}>
            <ToBeConfirmed>{detail.organizingTeamEmailNote}</ToBeConfirmed>
          </div>

          <h3 className="type-h3" style={{ marginTop: 48, marginBottom: 16 }}>Student Team</h3>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {detail.organizingTeamStudents.map((p) => (
                <tr key={p.name}>
                  <td>{p.name}</td>
                  <td>{p.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ToBeConfirmed>{detail.notLiveSectionsNote}</ToBeConfirmed>
        </div>
      </section>

      <Footer />
    </>
  );
}
