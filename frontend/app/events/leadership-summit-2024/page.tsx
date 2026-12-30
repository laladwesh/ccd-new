import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import { getEvent } from "../../../lib/content";

export const metadata = {
  title: "Leadership Summit 2024",
  description: "Recap of Leadership Summit 2024 at IIT Guwahati, hosted by the Centre for Career Development.",
};

export default function LeadershipSummit2024Page() {
  const event = getEvent("leadership-summit-2024");
  if (!event) return null;

  return (
    <>
      <Header />

      <section className="section">
        <div className="container event-entry">
          <span className="type-label status">Archive Record</span>
          <h1 className="type-h1" style={{ marginTop: 16 }}>{event.title}</h1>
          <p className="type-caption" style={{ marginTop: 16 }}>{event.dateDisplay} · {event.venue}</p>
          <p className="type-body" style={{ marginTop: 24, maxWidth: "72ch" }}>
            Leadership Summit 2024 brought together thought leaders, industry experts, and bright scholars
            at IIT Guwahati for two days of leadership talks, panel discussions, and networking, built around
            the theme of grooming young talent for the future.
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}
