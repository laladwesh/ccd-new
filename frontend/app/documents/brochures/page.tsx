import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import DocumentList from "../../../components/ui/DocumentList";
import { getDocuments } from "../../../lib/content";

export const metadata = {
  title: "Brochures",
  description:
    "Download placement brochures, department and school brochures from the Centre for Career Development, IIT Guwahati.",
};

export default function BrochuresPage() {
  const brochures = getDocuments("brochure");

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <p className="type-caption">Home / Documents / Brochures</p>
          <h1 className="type-h1 mt-4 mb-8">
            Brochures
          </h1>

          <DocumentList
            items={brochures.map((doc) => ({
              id: doc.id,
              title: doc.title,
              href: doc.fileAsset,
              meta: [doc.department, doc.periodLabel ?? (doc.periodLabelStatus ? "Period to be confirmed" : null)],
            }))}
          />
        </div>
      </section>

      <Footer />
    </>
  );
}
