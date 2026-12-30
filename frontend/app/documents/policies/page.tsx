import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import DocumentList from "../../../components/ui/DocumentList";
import { getDocuments } from "../../../lib/content";

export const metadata = {
  title: "Policies & Forms",
  description:
    "Placement and internship policies, guidelines, and downloadable forms from the Centre for Career Development, IIT Guwahati.",
};

export default function PoliciesPage() {
  const policies = getDocuments("policy");
  const forms = getDocuments("form");

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <p className="type-caption">Home / Documents / Policies &amp; Forms</p>
          <h1 className="type-h1" style={{ marginTop: 16 }}>
            Policies &amp; Forms
          </h1>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 32 }}>
            Policies
          </h2>
          <DocumentList
            items={policies.map((doc) => ({ id: doc.id, title: doc.title, href: doc.fileAsset }))}
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 32 }}>
            Forms
          </h2>
          <DocumentList
            items={forms.map((doc) => ({ id: doc.id, title: doc.title, href: doc.fileAsset }))}
          />
        </div>
      </section>

      <Footer />
    </>
  );
}
