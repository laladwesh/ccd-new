import { Mail } from "lucide-react";
import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import ToBeConfirmed from "../../../components/ui/ToBeConfirmed";
import { getEvent } from "../../../lib/content";

export const metadata = {
  title: "Leadership Summit 2024 — Centre for Career Development, IIT Guwahati",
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
            On the source site, this was a separate 2024 event microsite with its own non-CCD-branded design,
            reachable only through the sitemap (not linked from the header, sidebar, or footer of any other
            page). Almost all of its content — the hero, events, about, committee, sponsors, and registration
            sections — was baked into images rather than real text, so it is not reproduced here. The page&apos;s
            own contact details, which were real text, are carried over below.
          </p>
          <div className="contact-row" style={{ marginTop: 24 }}>
            <Mail size={20} strokeWidth={1.5} className="icon-muted" aria-hidden="true" />
            <a href="mailto:events_ccd@iitg.ac.in">events_ccd@iitg.ac.in</a>
          </div>
          <p className="type-body" style={{ marginTop: 32 }}>
            External links from the source page (not verified live, may have expired):
          </p>
          <ul style={{ marginTop: 8 }}>
            <li className="type-body"><a href="https://drive.google.com/file/d/1AlzjIdHLruuB-QTTJ2FqRf4al68I_N48/view?usp=drive_link" target="_blank" rel="noreferrer">Brochure (Google Drive)</a></li>
            <li className="type-body"><a href="https://drive.google.com/file/d/1IrpVDUaYiMCa-Mk2OmHzUBnHgFRY84Cp/view?usp=drive_link" target="_blank" rel="noreferrer">Schedule (Google Drive)</a></li>
            <li className="type-body"><a href="https://forms.office.com/r/xye4pQhEDR" target="_blank" rel="noreferrer">Registration (Microsoft Forms)</a></li>
          </ul>
          <div style={{ marginTop: 32 }}>
            <ToBeConfirmed>
              Whether this event should be fully reinstated with its original content, kept as an archive
              record only (as shown here), or removed entirely, is to be confirmed with CCD.
            </ToBeConfirmed>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
