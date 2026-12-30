import { Mail, Phone, Globe, Link2, MoveRight } from "lucide-react";
import { withBase } from "../../lib/basePath";

export default function TeamCard({
  name,
  lines = [],
  photoAsset,
  showPhotoSlot = false,
  email,
  phone,
  homepage,
  linkedin,
}: {
  name: string;
  lines?: Array<string | null | undefined>;
  photoAsset?: string;
  showPhotoSlot?: boolean;
  email?: string;
  phone?: string;
  homepage?: string;
  linkedin?: string;
}) {
  const filteredLines = lines.filter(Boolean);
  const profileLink = homepage || linkedin;

  if (showPhotoSlot) {
    return (
      <div className="team-card-outer">
        <div className="team-card team-card--photo">
          <div className="team-card-photo-frame">
            {photoAsset ? (
              <img src={encodeURI(withBase(photoAsset))} alt={name} className="team-card-photo-img" />
            ) : (
              <div className="team-card-photo-placeholder">Photo to be supplied</div>
            )}
          </div>
          <div className="team-card-panel">
            <p className="team-card-name">{name}</p>
            {filteredLines.map((line, i) => (
              <p className="team-card-line" key={i}>{line}</p>
            ))}

            {(email || phone) && (
              <div className="team-card-contact">
                {email && (
                  <a href={`mailto:${email}`} className="team-card-contact-row">
                    <Mail size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>{email}</span>
                  </a>
                )}
                {phone && (
                  <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="team-card-contact-row">
                    <Phone size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>{phone}</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {profileLink && (
          <a
            href={profileLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name}'s profile`}
            className="team-card-arrow-btn"
          >
            <MoveRight size={40} strokeWidth={2} aria-hidden="true" />
          </a>
        )}
      </div>
    );
  }

  const links = [
    homepage && { href: homepage, label: "Homepage", Icon: Globe },
    linkedin && { href: linkedin, label: "LinkedIn", Icon: Link2 },
  ].filter(Boolean) as Array<{ href: string; label: string; Icon: typeof Globe }>;

  return (
    <div className="team-card team-card--plain">
      <p className="team-card-name">{name}</p>
      {filteredLines.map((line, i) => (
        <p className="team-card-line" key={i}>{line}</p>
      ))}

      {(email || phone || links.length > 0) && (
        <div className="team-card-contact">
          {email && (
            <a href={`mailto:${email}`} className="team-card-contact-row">
              <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{email}</span>
            </a>
          )}
          {phone && (
            <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="team-card-contact-row">
              <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{phone}</span>
            </a>
          )}
          {links.length > 0 && (
            <div className="team-card-links">
              {links.map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="team-card-icon-link">
                  <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
