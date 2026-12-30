import type { ReactNode } from "react";
import { Calendar, ChevronDown, ChevronRight } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ToBeConfirmed from "../components/ui/ToBeConfirmed";
import HeroCarousel from "../components/ui/HeroCarousel";
import { getAnnouncements, getEvent, getMessages, getSiteProfile, getTeamByCategory, getWhyRecruit } from "../lib/content";
import MessagesSection from "../components/sections/MessagesSection";

const EMAIL_PATTERN = /[\w.+-]+@[\w-]+\.[\w.-]+/g;

function linkifyEmails(text: string) {
  const parts = text.split(EMAIL_PATTERN);
  const matches = text.match(EMAIL_PATTERN) ?? [];
  const nodes: ReactNode[] = [];
  parts.forEach((part, i) => {
    nodes.push(part);
    if (matches[i]) {
      nodes.push(
        <a key={i} href={`mailto:${matches[i]}`}>
          {matches[i]}
        </a>
      );
    }
  });
  return nodes;
}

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
  title: { absolute: "Centre for Career Development — Indian Institute of Technology Guwahati" },
  description:
    "Centre for Career Development (CCD) at IIT Guwahati centrally handles campus placements and internships — placement procedure, brochures, placement reports, FAQs, and contacts for recruiters and students.",
};

export default function HomePage() {
  const profile = getSiteProfile();
  const announcements = getAnnouncements();
  const conclave = getEvent("industry-conclave-2026");
  const facultyCoordinators = getTeamByCategory("faculty_coordinator").filter((p) => p.active && p.coordinatorId);
  const lscCurrent = getTeamByCategory("lead_student_coordinator").filter((p) => p.active);
  const whyRecruit = getWhyRecruit();
  const messages = getMessages();

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: profile.centreName,
    alternateName: "CCD",
    parentOrganization: {
      "@type": "CollegeOrUniversity",
      name: profile.instituteName,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: profile.address,
    },
    telephone: profile.phone,
    email: profile.emails[0]?.address,
    sameAs: profile.socialLinks.map((s) => s.url),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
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
          <a
            href="/placement-procedure"
            className="type-body inline-flex items-center gap-2 text-paper mt-6"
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

                  <details className="learn-more">
                    <summary className="learn-more-toggle">
                      Learn more
                      <ChevronDown size={18} strokeWidth={1.75} className="learn-more-chevron" aria-hidden="true" />
                    </summary>

                    <div className="learn-more-body">
                      {topic.rankings && (
                        <div className="stat-list">
                          {topic.rankings.map((r) => (
                            <div className="stat-row" key={r.label}>
                              <span className="stat-row-label">
                                {r.label} <span className="text-muted">({r.year})</span>
                              </span>
                              <span className="stat-row-value">{r.value}</span>
                            </div>
                          ))}
                        </div>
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
                        <div style={{ marginTop: 16, display: "grid", gap: 16 }}>
                          {topic.subsections.map((s) => (
                            <div key={s.heading}>
                              <p className="type-body font-semibold text-ink">{s.heading}</p>
                              <p className="type-body text-muted mt-1">{s.body}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {topic.admissionRoutes && (
                        <div className="stat-list">
                          {topic.admissionRoutes.map((r) => (
                            <div className="stat-row" key={r.programme}>
                              <span className="stat-row-label">{r.programme}</span>
                              <span className="stat-row-value">{r.route}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      {topic.sourceNote && (
                        <div style={{ marginTop: 16 }}>
                          <ToBeConfirmed>{topic.sourceNote}</ToBeConfirmed>
                        </div>
                      )}

                      {topic.departments && (
                        <>
                          <p className="type-caption font-semibold text-muted mt-4">Departments</p>
                          <div className="tag-list">{topic.departments.map((d) => <span className="tag-chip" key={d}>{d}</span>)}</div>
                          <p className="type-caption font-semibold text-muted mt-4">Schools</p>
                          <div className="tag-list">{topic.schools!.map((s) => <span className="tag-chip" key={s}>{s}</span>)}</div>
                          <p className="type-caption font-semibold text-muted mt-4">Centres</p>
                          <div className="tag-list">{topic.centres!.map((c) => <span className="tag-chip" key={c}>{c}</span>)}</div>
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
              <div className={`entry${a.date ? "" : " entry--no-date"}`} key={a.id}>
                {a.date && (
                  <span className="date tabular-nums" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Calendar size={20} strokeWidth={1.5} className="icon-muted" aria-hidden="true" />
                    {a.date}
                  </span>
                )}
                <div>
                  <h3 className="type-h3" style={{ marginBottom: 8 }}>
                    {a.title}
                  </h3>
                  <p className="type-body">{linkifyEmails(a.bodyText)}</p>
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
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <div className="ruled-list">
            <div className="row">
              <span className="n">01</span>
              <div>
                <a href="/placement-procedure" className="section-link type-h3 mb-0">
                  View the Placement Procedure
                  <ChevronRight size={20} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <p className="type-body mt-2">
                  A step-by-step look at how campus placements are coordinated — from a company first reaching
                  out, through job postings, tests and interviews, to the final offer letter.
                </p>
              </div>
            </div>
            <div className="row">
              <span className="n">02</span>
              <div>
                <a href="/students/internship-procedure" className="section-link type-h3 mb-0">
                  View the Internship Procedure
                  <ChevronRight size={20} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <p className="type-body mt-2">
                  How internships are coordinated end-to-end — largely the same process as placements, with
                  companies, student coordinators, and CCD working together, adapted for internship timelines.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 32 }}>
            Messages
          </h2>
          <MessagesSection messages={messages} />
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
