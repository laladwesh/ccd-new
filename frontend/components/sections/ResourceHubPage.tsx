import { ChevronRight, ExternalLink, Mail } from "lucide-react";
import Header from "../layout/Header";
import Footer from "../layout/Footer";
import ToBeConfirmed from "../ui/ToBeConfirmed";
import DocumentList from "../ui/DocumentList";
import { getDocumentsByIds } from "../../lib/content";
import { withBase } from "../../lib/basePath";

type HubContent = {
  title: string;
  leadParagraph: string;
  mainPoints: Array<{
    title: string;
    body: string;
    href?: string;
    links?: Array<{ label: string; href: string }>;
  }>;
  procedureLink: { label: string; href: string };
  relatedDocumentIds: string[];
  relatedDocumentNote?: string;
  contactEmails: Array<{ label: string; address: string }>;
  faqLink: { label: string; href: string; status: string };
  eligibilityLink?: { label: string; href: string };
};

export default function ResourceHubPage({ content }: { content: HubContent }) {
  const docs = getDocumentsByIds(content.relatedDocumentIds);

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <h1 className="type-h1">{content.title.split(" - ")[0]}</h1>
          <p className="type-lead" style={{ marginTop: 24 }}>
            {content.leadParagraph}
          </p>
          <a href={withBase(content.procedureLink.href)} className="procedure-callout">
            <span className="procedure-callout-text">
              <span className="type-h3 mb-0">{content.procedureLink.label}</span>
              <span className="type-caption text-muted" style={{ display: "block", marginTop: 4 }}>
                A step-by-step walkthrough, start to finish
              </span>
            </span>
            <ChevronRight size={24} strokeWidth={1.75} className="procedure-callout-arrow" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <div className="resource-grid">
            {content.mainPoints.map((point, i) => (
              <div className="resource-card" key={point.title}>
                <span className="resource-card-n">{String(i + 1).padStart(2, "0")}</span>
                {point.href ? (
                  <a href={withBase(point.href)} className="resource-row-link">
                    <h2 className="type-h3 mb-0">{point.title}</h2>
                    <ChevronRight size={20} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                ) : (
                  <h2 className="type-h3 mb-0">{point.title}</h2>
                )}
                <p className="type-body mt-3 resource-card-body">{point.body}</p>
                {point.links && point.links.length > 0 && (
                  <div className="resource-row-chips">
                    {point.links.map((link) => (
                      <a
                        key={link.label}
                        href={withBase(link.href)}
                        target="_blank"
                        rel="noreferrer"
                        className="resource-row-chip"
                      >
                        {link.label}
                        <ExternalLink size={16} strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 32 }}>
            Related Documents
          </h2>
          <DocumentList
            items={docs.map((d) => ({ id: d.id, title: d.title, href: d.fileAsset, meta: [d.periodLabel] }))}
          />
          {content.relatedDocumentNote && (
            <div style={{ marginTop: 16 }}>
              <ToBeConfirmed>{content.relatedDocumentNote}</ToBeConfirmed>
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 32 }}>
            Contact
          </h2>
          {content.contactEmails.map((e) => (
            <p className="contact-row type-body" key={e.address}>
              <Mail size={20} strokeWidth={1.5} className="icon-muted" aria-hidden="true" />
              <a href={`mailto:${e.address}`}>{e.address}</a>
            </p>
          ))}

          <h2 className="type-h2" style={{ marginTop: 48, marginBottom: 16 }}>
            FAQ
          </h2>
          <p className="type-body">
            <a href={withBase(content.faqLink.href)}>{content.faqLink.label}</a>
          </p>
          {content.faqLink.status !== "built" && (
            <div style={{ marginTop: 8 }}>
              <ToBeConfirmed>{content.faqLink.status}</ToBeConfirmed>
            </div>
          )}

          {content.eligibilityLink && (
            <>
              <h2 className="type-h2" style={{ marginTop: 48, marginBottom: 16 }}>
                Eligibility
              </h2>
              <p className="type-body">
                <a href={withBase(content.eligibilityLink.href)}>{content.eligibilityLink.label}</a>
              </p>
            </>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
