import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import { getDocuments } from "../../../lib/content";

export const metadata = {
  title: "Policies & Forms — Centre for Career Development, IIT Guwahati",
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
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {policies.map((doc) => (
                <tr key={doc.id}>
                  <td>{doc.title}</td>
                  <td style={{ textAlign: "right" }}>
                    <a href={doc.fileAsset}>Download</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="type-h2" style={{ marginBottom: 32 }}>
            Forms
          </h2>
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {forms.map((doc) => (
                <tr key={doc.id}>
                  <td>{doc.title}</td>
                  <td style={{ textAlign: "right" }}>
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
