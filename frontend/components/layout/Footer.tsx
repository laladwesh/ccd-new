import { Mail, Phone } from "lucide-react";
import { getSiteProfile } from "../../lib/content";

// Social icons are the official LinkedIn and Instagram brand assets, not
// from lucide-react (which ships no brand/social logos) — see REPORT.md
// for source, exact files, and license/usage terms for each. Email uses
// a plain Lucide icon since it isn't a brand mark.
const SOCIAL_ICON: Record<string, { src: string; alt: string }> = {
  linkedin: { src: "/icons/InBug-White.png", alt: "LinkedIn" },
  instagram: { src: "/icons/Instagram_Glyph_White.svg", alt: "Instagram" },
};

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
              <li><a href="/team/leadership">Head of Centre</a></li>
              <li><a href="/team/faculty-coordinators">Faculty Coordinators</a></li>
              <li><a href="/team/lead-student-coordinators">Student Coordinators</a></li>
              <li><a href="/team#administrative-staff">Administrative Staff</a></li>
            </ul>
          </div>
          <div>
            <h3>For Companies</h3>
            <ul>
              <li><a href="/procedure">Placement Process</a></li>
              <li><a href="/documents/brochures">Brochures</a></li>
              <li><a href="/documents/reports">Placement Reports</a></li>
              <li><a href="/recruiters/faq">F.A.Q.s</a></li>
              <li><a href="https://iitg.ac.in/intern/auth/login/recruiter" target="_blank" rel="noreferrer">Internship Portal</a></li>
              <li><a href="https://iitg.ac.in/placements/auth/login/recruiter" target="_blank" rel="noreferrer">Placement Portal</a></li>
            </ul>
          </div>
          <div>
            <h3>For Students</h3>
            <ul>
              <li><a href="/students">Resume Builder &amp; Resources</a></li>
              <li><a href="/students/faq">F.A.Q.s</a></li>
              <li><a href="https://iitg.ac.in/intern/auth/login/" target="_blank" rel="noreferrer">Internship Portal</a></li>
              <li><a href="https://iitg.ac.in/placements/auth/login/" target="_blank" rel="noreferrer">Placement Portal</a></li>
              <li><a href="https://iitg.ac.in/dday" target="_blank" rel="noreferrer">DDay Portal</a></li>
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
                    <img src={icon.src} alt="" width={20} height={20} aria-hidden="true" />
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
          © {year} {profile.copyrightHolder}
        </div>
      </div>
    </footer>
  );
}
