import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import DocumentList from "../../../components/ui/DocumentList";
import { getDocuments } from "../../../lib/content";

export const metadata = {
  title: "Placement Reports",
  description:
    "Annual placement report PDFs published by the Centre for Career Development, IIT Guwahati, 2003–2026.",
};

export default function ReportsPage() {
  const reports = getDocuments("report");

  return (
    <>
      <Header />

      <section className="section">
        <div className="container">
          <p className="type-caption">Home / Documents / Reports</p>
          <h1 className="type-h1 mt-4 mb-8">
            Placement Reports
          </h1>

          <DocumentList
            items={reports.map((doc) => ({
              id: doc.id,
              title: doc.title,
              href: doc.fileAsset,
              meta: [doc.periodLabel],
            }))}
          />
        </div>
      </section>

      <Footer />
    </>
  );
}
