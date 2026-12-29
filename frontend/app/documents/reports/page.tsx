import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import { getDocuments } from "../../../lib/content";

export const metadata = {
  title: "Placement Reports — Centre for Career Development, IIT Guwahati",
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

          <table>
            <caption>Reports</caption>
            <thead>
              <tr>
                <th>Title</th>
                <th className="hidden sm:table-cell">Category</th>
                <th>Period</th>
                <th>Date</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {reports.map((doc) => (
                <tr key={doc.id}>
                  <td>{doc.title}</td>
                  <td className="hidden sm:table-cell">Report</td>
                  <td className="tabular-nums">{doc.periodLabel ?? "—"}</td>
                  <td className="type-caption">Date to be confirmed</td>
                  <td className="text-right">
                    <a href={doc.fileAsset}>Download</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Footer />
    </>
  );
}
