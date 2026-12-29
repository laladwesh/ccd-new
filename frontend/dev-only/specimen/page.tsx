import ComputedReadout from "./ComputedReadout";

export const metadata = {
  title: "Type Specimen — CCD",
};

const tokens: Array<{
  token: string;
  className: string;
  tag: keyof React.JSX.IntrinsicElements;
  sample: string;
  spec: string;
}> = [
  {
    token: "type-display",
    className: "type-display",
    tag: "div",
    sample: "Centre for Career Development",
    spec: "Source Serif 4 · 600 · 52/40px · 1.1 · -0.01em",
  },
  {
    token: "type-h1",
    className: "type-h1",
    tag: "h1",
    sample: "Centre for Career Development",
    spec: "Source Serif 4 · 600 · 41/34px · 1.15 · -0.005em",
  },
  {
    token: "type-h2",
    className: "type-h2",
    tag: "h2",
    sample: "Why Recruit From the Institute",
    spec: "Source Serif 4 · 600 · 33/28px · 1.2 · 0",
  },
  {
    token: "type-h3",
    className: "type-h3",
    tag: "h3",
    sample: "Rankings",
    spec: "IBM Plex Sans · 600 · 22/20px · 1.3 · 0",
  },
  {
    token: "type-lead",
    className: "type-lead",
    tag: "p",
    sample:
      "The Centre centrally coordinates campus placements and internships for graduating students.",
    spec: "IBM Plex Sans · 400 · 21/19px · 1.5 · 0",
  },
  {
    token: "type-body",
    className: "type-body",
    tag: "p",
    sample:
      "Ranked 8th nationally in the NIRF Engineering 2025 rankings, the Institute maintains sustained academic investment.",
    spec: "IBM Plex Sans · 400 · 17/16px · 1.6 · 0",
  },
  {
    token: "type-label",
    className: "type-label",
    tag: "span",
    sample: "Placement Reports",
    spec: "IBM Plex Sans · 600 · 13/13px · 1.4 · +0.08em uppercase",
  },
  {
    token: "type-caption",
    className: "type-caption",
    tag: "span",
    sample: "Institute campus, Guwahati",
    spec: "IBM Plex Sans · 400 · 14/14px · 1.5 · 0",
  },
];

export default function SpecimenPage() {
  return (
    <main className="container candidate-a" style={{ paddingTop: 48, paddingBottom: 96 }}>
      <p className="type-caption">
        CCD Placement Cell — Type Specimen — Candidate A (Source Serif 4 + IBM Plex Sans) — not chosen, see /specimen-b and REPORT.md §1c
      </p>
      <h1 className="type-h1" style={{ margin: "16px 0 48px" }}>
        Type Scale
      </h1>

      <style>{`
        .specimen-row{padding:24px 0;border-top:1px solid var(--color-rule)}
        .specimen-row:first-of-type{border-top:none}
        .specimen-meta{display:flex;flex-wrap:wrap;gap:16px;align-items:baseline;margin-bottom:8px}
        .specimen-computed{font-family:var(--font-body);font-size:12px;color:var(--color-muted)}
      `}</style>

      {tokens.map((t) => (
        <div key={t.token}>
          <div className="specimen-row" style={{ borderTop: "none", paddingBottom: 0 }}>
            <span className="type-caption">{t.spec}</span>
          </div>
          <ComputedReadout
            token={t.token}
            className={t.className}
            tag={t.tag}
            sample={t.sample}
          />
        </div>
      ))}

      <h2 className="type-h2" style={{ margin: "64px 0 24px" }}>
        Tabular Numerals Check
      </h2>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Placement Report, 2025 – 2026</td>
            <td>Report</td>
            <td className="tabular-nums">11 May 2026</td>
          </tr>
          <tr>
            <td>Placement Report, 2011 – 2012</td>
            <td>Report</td>
            <td className="tabular-nums">1 Jan 2012</td>
          </tr>
        </tbody>
      </table>
      <p className="type-caption" style={{ marginTop: 16 }}>
        Numerals above should align in fixed-width columns (tabular-nums), not
        proportionally spaced.
      </p>
    </main>
  );
}
