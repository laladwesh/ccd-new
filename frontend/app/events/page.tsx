// Events hub page disabled per direct instruction — kept here commented
// (not deleted) so it can be restored easily. Its own route segment
// pages (/events/industry-conclave-2026, /events/leadership-summit-2024)
// and the nav entry (nav.json, now "active": false) are unaffected/also
// turned off separately.
/*
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import { getEvent } from "../../lib/content";
import { withBase } from "../../lib/basePath";

export const metadata = {
  title: "Events",
  description: "Past placement and recruitment events hosted by the Centre for Career Development, IIT Guwahati.",
};

export default function EventsHubPage() {
  const conclave = getEvent("industry-conclave-2026");
  const summit = getEvent("leadership-summit-2024");
  const events = [conclave, summit].filter((e): e is NonNullable<typeof e> => Boolean(e));

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <h1 className="type-h1">Events</h1>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          {events.map((e) => (
            <div className="event-entry" key={e.id} style={{ marginBottom: 32 }}>
              <span className="type-label status">Archive Record</span>
              <h2 className="type-h2" style={{ marginTop: 16 }}>
                <a href={withBase(`/events/${e.slug}`)}>{e.title}</a>
              </h2>
              <p className="type-caption" style={{ marginTop: 16 }}>
                {e.dateDisplay} · {e.venue}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
*/

export default function EventsHubPage() {
  return null;
}
