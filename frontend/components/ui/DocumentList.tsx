import { withBase } from "../../lib/basePath";

export default function DocumentList({
  items,
}: {
  items: Array<{ id: string; title: string; meta?: Array<string | null | undefined>; href: string }>;
}) {
  return (
    <div className="document-list">
      {items.map((item) => (
        <div className="document-row" key={item.id}>
          <div>
            <p className="document-row-title">{item.title}</p>
            {item.meta && item.meta.filter(Boolean).length > 0 && (
              <p className="document-row-meta">{item.meta.filter(Boolean).join(" · ")}</p>
            )}
          </div>
          <div className="document-row-actions">
            <a href={withBase(item.href)} target="_blank" rel="noreferrer" className="document-action-link">
              View
            </a>
            <a href={withBase(item.href)} download className="document-action-link">
              Download
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
