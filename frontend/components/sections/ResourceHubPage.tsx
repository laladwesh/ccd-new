import { ChevronRight, FileText, Download, Mail } from "lucide-react";
import Header from "../layout/Header";
import Footer from "../layout/Footer";
import ToBeConfirmed from "../ui/ToBeConfirmed";
import { getDocumentsByIds } from "../../lib/content";

type HubContent = {
  title: string;
  updatedAt: string | null;
  updatedAtStatus: string;
  leadParagraph: string;
  mainPoints: Array<{ title: string; body: string }>;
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
          {content.updatedAtStatus === "to be confirmed" && (
            <div style={{ marginTop: 16 }}>
              <ToBeConfirmed>Date of last update not published on the source site</ToBeConfirmed>
            </div>
          )}
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <div className="ruled-list">
            {content.mainPoints.map((point, i) => (
              <div className="row" key={point.title}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h2 className="type-h3" style={{ marginBottom: 8 }}>
                    {point.title}
                  </h2>
                  <p className="type-body">{point.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <a href={content.procedureLink.href} className="type-body">
            {content.procedureLink.label}
            <ChevronRight
              size={20}
              strokeWidth={1.5}
              className="icon-interactive icon-inline"
              style={{ marginLeft: 8, marginRight: 0 }}
              aria-hidden="true"
            />
          </a>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 32 }}>
            Related Documents
          </h2>
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Period</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {docs.map((d) => (
                <tr key={d.id}>
                  <td>
                    <span className="doc-row">
                      <FileText size={20} strokeWidth={1.5} className="icon-muted" aria-hidden="true" />
                      {d.title}
                    </span>
                  </td>
                  <td className="tabular-nums">{d.periodLabel ?? "—"}</td>
                  <td style={{ textAlign: "right" }}>
                    <a href={d.fileAsset} className="doc-row" style={{ justifyContent: "flex-end" }}>
                      <Download size={20} strokeWidth={1.5} className="icon-interactive" aria-hidden="true" />
                      Download
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
            <a href={content.faqLink.href}>{content.faqLink.label}</a>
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
                <a href={content.eligibilityLink.href}>{content.eligibilityLink.label}</a>
              </p>
            </>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
