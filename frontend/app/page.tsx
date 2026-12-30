import { Calendar, ChevronRight } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ToBeConfirmed from "../components/ui/ToBeConfirmed";
import HeroCarousel from "../components/ui/HeroCarousel";
import { getAnnouncements, getEvent, getSiteProfile, getTeamByCategory, getWhyRecruit } from "../lib/content";

const heroImages = [
  { src: "/assets/img/home-carousel/slide-01.jpg", alt: "IIT Guwahati campus at sunset" },
  { src: "/assets/img/home-carousel/slide-02.jpg", alt: "Aerial view of an IIT Guwahati hostel" },
  { src: "/assets/img/home-carousel/slide-03.jpg", alt: "Aerial view of IIT Guwahati academic buildings" },
  { src: "/assets/img/home-carousel/slide-04.jpg", alt: "IIT Guwahati library building" },
  { src: "/assets/img/home-carousel/slide-05.jpg", alt: "Aerial view of the IIT Guwahati campus and lake" },
  { src: "/assets/img/home-carousel/slide-06.jpg", alt: "IIT Guwahati hostel buildings" },
  { src: "/assets/img/home-carousel/slide-07.jpg", alt: "IIT Guwahati main building at sunset" },
  { src: "/assets/img/home-carousel/slide-08.jpg", alt: "Aerial view of IIT Guwahati hostel blocks" },
  { src: "/assets/img/home-carousel/slide-09.jpg", alt: "Aerial view of IIT Guwahati hostels and campus" },
  { src: "/assets/img/home-carousel/slide-10.jpg", alt: "Aerial view of IIT Guwahati hostels at sunrise" },
];

export const metadata = {
  title: "Centre for Career Development — Indian Institute of Technology Guwahati",
  description:
    "Centre for Career Development (CCD), Indian Institute of Technology Guwahati — the Institute's placement cell.",
};

export default function HomePage() {
  const profile = getSiteProfile();
  const announcements = getAnnouncements();
  const conclave = getEvent("industry-conclave-2026");
  const facultyCoordinators = getTeamByCategory("faculty_coordinator").filter((p) => p.active && p.coordinatorId);
  const lscCurrent = getTeamByCategory("lead_student_coordinator").filter((p) => p.active);
  const whyRecruit = getWhyRecruit();

  return (
    <>
      <Header overlay />

      <section className="hero-split">
        <HeroCarousel images={heroImages} />
        <div className="hero-scrim" />
        <div className="hero-panel">
          <p className="type-caption hero-eyebrow">
            {profile.instituteName}
          </p>
          <h1 className="type-display">{profile.centreName}</h1>
          <hr className="accent-rule mt-6" />
          <p className="type-lead hero-lead">
            Centre for Career Development (CCD) of the Institute centrally
            handles all aspects of campus placements for the graduating
            students of all Departments. CCD is well equipped with
            excellent infrastructure to support each and every stage of
            the placement processes. CCD staff members assist in arranging
            Pre-Placement Talks, Written Tests, Group Discussions, and
            Interviews etc. are made as per the requirements of the
            Organizations.
          </p>
          <div className="hero-cta-row">
            <a className="btn btn-secondary" href="/recruiters">
              For Recruiters
            </a>
            <a className="btn btn-secondary" href="/students">
              For Students
            </a>
          </div>
        </div>

        <div className="absolute left-6 md:left-12 bottom-4 z-[2] flex items-center h-14">
          <a
            href="/procedure"
            className="type-body inline-flex items-center gap-2 text-footer-secondary"
          >
            View the placement procedure
            <ChevronRight size={20} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </section>

      {conclave && (
        <section className="section section-band">
          <div className="container event-entry">
            <span className="type-label status">Archive Record</span>
            <h2 className="type-h2">{conclave.homeSnippetTitle ?? conclave.title}</h2>
            <p className="type-body" style={{ marginTop: 16, maxWidth: "72ch" }}>
              {conclave.homeSnippetBody ?? conclave.overviewText}
            </p>
            <p className="type-caption" style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 8 }}>
              <Calendar size={20} strokeWidth={1.5} className="icon-muted" aria-hidden="true" />
              Held <time className="tabular-nums">{conclave.dateDisplay}</time> ·{" "}
              {conclave.venue}
            </p>
            <p style={{ marginTop: 16 }}>
              <a href={`/events/${conclave.slug}`} className="type-body" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                View Conclave Recap &amp; Details
                <ChevronRight size={20} strokeWidth={1.5} className="icon-interactive" aria-hidden="true" />
              </a>
            </p>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 32 }}>
            Why Recruit From IIT Guwahati?
          </h2>
          <div className="ruled-list">
            {whyRecruit.map((topic, i) => (
              <div className="row" key={topic.title}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="type-h3" style={{ marginBottom: 8 }}>{topic.title}</h3>
                  <p className="type-body">{topic.bodyText}</p>

                  <details style={{ marginTop: 16 }}>
                    <summary className="type-caption" style={{ cursor: "pointer", color: "var(--color-forest)" }}>
                      Learn more
                    </summary>

                    <div style={{ marginTop: 16 }}>
                      {topic.rankings && (
                        <table>
                          <thead>
                            <tr>
                              <th>Ranking</th>
                              <th>Year</th>
                              <th>Result</th>
                            </tr>
                          </thead>
                          <tbody>
                            {topic.rankings.map((r) => (
                              <tr key={r.label}>
                                <td>{r.label}</td>
                                <td className="tabular-nums">{r.year}</td>
                                <td className="tabular-nums">{r.value}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                      {topic.rankingFiguresStatus && (
                        <div style={{ marginTop: 16 }}>
                          <ToBeConfirmed>{topic.rankingFiguresStatus}</ToBeConfirmed>
                        </div>
                      )}

                      {topic.paragraphs?.map((p, pi) => (
                        <p className="type-body" key={pi} style={{ marginTop: pi === 0 ? 0 : 16 }}>{p}</p>
                      ))}
                      {topic.subsections && (
                        <div style={{ marginTop: 16 }}>
                          {topic.subsections.map((s) => (
                            <p className="type-body" key={s.heading} style={{ marginTop: 16 }}>
                              <strong>{s.heading}</strong><br />
                              {s.body}
                            </p>
                          ))}
                        </div>
                      )}

                      {topic.admissionRoutes && (
                        <table>
                          <thead>
                            <tr>
                              <th>Programme</th>
                              <th>Admission Route</th>
                            </tr>
                          </thead>
                          <tbody>
                            {topic.admissionRoutes.map((r) => (
                              <tr key={r.programme}>
                                <td>{r.programme}</td>
                                <td>{r.route}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                      {topic.sourceNote && (
                        <div style={{ marginTop: 16 }}>
                          <ToBeConfirmed>{topic.sourceNote}</ToBeConfirmed>
                        </div>
                      )}

                      {topic.departments && (
                        <>
                          <p className="type-body" style={{ fontWeight: 600 }}>Departments</p>
                          <ul>{topic.departments.map((d) => <li className="type-body" key={d}>{d}</li>)}</ul>
                          <p className="type-body" style={{ fontWeight: 600, marginTop: 16 }}>Schools</p>
                          <ul>{topic.schools!.map((s) => <li className="type-body" key={s}>{s}</li>)}</ul>
                          <p className="type-body" style={{ fontWeight: 600, marginTop: 16 }}>Centres</p>
                          <ul>{topic.centres!.map((c) => <li className="type-body" key={c}>{c}</li>)}</ul>
                        </>
                      )}
                      {topic.countsStatus && (
                        <div style={{ marginTop: 16 }}>
                          <ToBeConfirmed>{topic.countsStatus}</ToBeConfirmed>
                        </div>
                      )}
                    </div>
                  </details>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 32 }}>
            Announcements
          </h2>
          <div className="dated-list">
            {announcements.map((a) => (
              <div className="entry" key={a.id}>
                <span className="date tabular-nums" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Calendar size={20} strokeWidth={1.5} className="icon-muted" aria-hidden="true" />
                  {a.date ?? "Date not published"}
                </span>
                <div>
                  <h3 className="type-h3" style={{ marginBottom: 8 }}>
                    {a.title}
                  </h3>
                  <p className="type-body">{a.bodyText}</p>
                  {a.linkUrl && (
                    <p style={{ marginTop: 8 }}>
                      <a
                        href={a.linkUrl}
                        target={a.linkUrl.startsWith("http") ? "_blank" : undefined}
                        rel={a.linkUrl.startsWith("http") ? "noreferrer" : undefined}
                        className="type-body"
                        style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
                      >
                        {a.linkLabel ?? "Learn more"}
                        <ChevronRight size={20} strokeWidth={1.5} className="icon-interactive" aria-hidden="true" />
                      </a>
                    </p>
                  )}
                  {a.dateStatus === "to be confirmed" && (
                    <div style={{ marginTop: 8 }}>
                      <ToBeConfirmed>
                        Posting date not published on the source site
                      </ToBeConfirmed>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 32 }}>
            Our Team
          </h2>
          <div className="ruled-list">
            <div className="row">
              <span className="n">01</span>
              <div>
                <a
                  href="/team/faculty-coordinators"
                  className="type-h3"
                  style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
                >
                  Faculty Coordinators ({facultyCoordinators.length})
                  <ChevronRight size={20} strokeWidth={1.5} className="icon-interactive" aria-hidden="true" />
                </a>
                <p className="type-body" style={{ marginTop: 8 }}>
                  {facultyCoordinators.map((p) => p.name).join(", ")}
                </p>
              </div>
            </div>
            <div className="row">
              <span className="n">02</span>
              <div>
                <a
                  href="/team/lead-student-coordinators"
                  className="type-h3"
                  style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
                >
                  Lead Student Coordinators ({lscCurrent.length})
                  <ChevronRight size={20} strokeWidth={1.5} className="icon-interactive" aria-hidden="true" />
                </a>
                <p className="type-body" style={{ marginTop: 8 }}>
                  {lscCurrent.map((p) => p.name).join(", ")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
