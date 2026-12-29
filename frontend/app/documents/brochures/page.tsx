import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import ToBeConfirmed from "../../../components/ui/ToBeConfirmed";
import { getDocuments } from "../../../lib/content";

export const metadata = {
  title: "Brochures — Centre for Career Development, IIT Guwahati",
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

          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th className="hidden sm:table-cell">Department</th>
                <th>Period</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {brochures.map((doc) => (
                <tr key={doc.id}>
                  <td>{doc.title}</td>
                  <td className="hidden sm:table-cell">{doc.department ?? "—"}</td>
                  <td className="tabular-nums">
                    {doc.periodLabel ?? (doc.periodLabelStatus ? "To be confirmed" : "—")}
                  </td>
                  <td className="text-right">
                    <a href={doc.fileAsset}>Download</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-8">
            <ToBeConfirmed>
              Two similarly-named brochures exist — &ldquo;Department Brochure — Rural Technology&rdquo; and
              &ldquo;School of Agro and Rural Technology&rdquo; — with different files. Whether both are
              intentionally distinct, or one is stale, is to be confirmed.
            </ToBeConfirmed>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
