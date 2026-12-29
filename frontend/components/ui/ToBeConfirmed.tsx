import { AlertCircle } from "lucide-react";

/**
 * Status icon for "to be confirmed" notes, per the icon kit: informational
 * icon, muted colour, decorative (the text itself carries the meaning, so
 * the icon is aria-hidden rather than needing its own label).
 */
export default function ToBeConfirmed({ children }: { children: React.ReactNode }) {
  return (
    <p className="type-caption note-with-icon">
      <AlertCircle size={20} strokeWidth={1.5} className="icon-muted" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
