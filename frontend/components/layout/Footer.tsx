import { Mail, Phone } from "lucide-react";
import { getSiteProfile } from "../../lib/content";
import { withBase } from "../../lib/basePath";

// Social icons are the official LinkedIn and Instagram brand assets, not
// from lucide-react (which ships no brand/social logos) — see REPORT.md
// for source, exact files, and license/usage terms for each. Email uses
// a plain Lucide icon since it isn't a brand mark.
const SOCIAL_ICON: Record<string, { src: string; alt: string }> = {
  linkedin: { src: "/icons/InBug-White.png", alt: "LinkedIn" },
  instagram: { src: "/icons/Instagram_Glyph_White.svg", alt: "Instagram" },
};

// An 8-bit/pixel-art heart, drawn as blocky <rect> cells on a 7x6 grid
// rather than a smooth icon or emoji, per direct instruction.
const PIXEL_HEART_CELLS = [
  [1, 0], [2, 0], [4, 0], [5, 0],
  [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1],
  [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2],
  [1, 3], [2, 3], [3, 3], [4, 3], [5, 3],
  [2, 4], [3, 4], [4, 4],
  [3, 5],
];

function PixelHeart() {
  return (
    <svg
      width="14"
      height="12"
      viewBox="0 0 7 6"
      aria-hidden="true"
      style={{ display: "inline-block", verticalAlign: "-1px", margin: "0 2px" }}
    >
      {PIXEL_HEART_CELLS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#dc2626" />
      ))}
    </svg>
  );
}

export default function Footer() {
  const profile = getSiteProfile();
  const year = new Date().getFullYear();
  const generalEmail = profile.emails.find((e) => e.label === "General")?.address ?? profile.emails[0].address;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="cols">
          <div>
            <h3>CCD Team</h3>
            <ul>
              <li><a href={withBase("/team/leadership")}>Head of Centre</a></li>
              <li><a href={withBase("/team/faculty-coordinators")}>Faculty Coordinators</a></li>
              <li><a href={withBase("/team/lead-student-coordinators")}>Student Coordinators</a></li>
              <li><a href={withBase("/team#administrative-staff")}>Administrative Staff</a></li>
            </ul>
          </div>
          <div>
            <h3>For Companies</h3>
            <ul>
              <li><a href={withBase("/placement-procedure")}>Placement Process</a></li>
              <li><a href={withBase("/documents/brochures")}>Brochures</a></li>
              <li><a href={withBase("/documents/reports")}>Placement Reports</a></li>
              <li><a href={withBase("/recruiters/faq")}>F.A.Q.s</a></li>
              <li><a href="https://iitg.ac.in/intern/auth/login/recruiter" target="_blank" rel="noreferrer">Internship Portal</a></li>
              <li><a href="https://iitg.ac.in/placements/auth/login/recruiter" target="_blank" rel="noreferrer">Placement Portal</a></li>
            </ul>
          </div>
          <div>
            <h3>For Students</h3>
            <ul>
              <li><a href={withBase("/students")}>Resume Builder &amp; Resources</a></li>
              <li><a href={withBase("/students/faq")}>F.A.Q.s</a></li>
              <li><a href="https://iitg.ac.in/intern/auth/login/" target="_blank" rel="noreferrer">Internship Portal</a></li>
              <li><a href="https://iitg.ac.in/placements/auth/login/" target="_blank" rel="noreferrer">Placement Portal</a></li>
              <li><a href="https://iitg.ac.in/dday" target="_blank" rel="noreferrer">DDay Portal</a></li>
              <li><a href="https://play.google.com/store/apps/details?id=com.ccd.application" target="_blank" rel="noreferrer">CCD IITG App — Android</a></li>
              <li><a href="https://apps.apple.com/app/ccd-iitg/id6770862333" target="_blank" rel="noreferrer">CCD IITG App — iOS</a></li>
            </ul>
          </div>
          <div>
            <h3>{profile.centreName}</h3>
            <div className="contact-row">
              <Phone size={20} strokeWidth={1.5} className="icon-muted" aria-hidden="true" />
              <span>{profile.phone}</span>
            </div>
            <div style={{ display: "flex", gap: 16, marginTop: 16 }}>
              {profile.socialLinks.map((s) => {
                const icon = SOCIAL_ICON[s.platform];
                if (!icon) return null;
                return (
                  <a key={s.platform} href={s.url} aria-label={`CCD on ${icon.alt}`}>
                    <img src={withBase(icon.src)} alt="" width={20} height={20} aria-hidden="true" />
                  </a>
                );
              })}
              <a href={`mailto:${generalEmail}`} aria-label="Email CCD">
                <Mail size={20} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div className="legal">
          <span>© {year} {profile.copyrightHolder}</span>
          <span>
            Designed, Developed and Deployed with
            <PixelHeart />
            by{" "}
            <a href="https://iitg.ac.in/dday/team" target="_blank" rel="noreferrer">
              Technical Support, CCD
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
