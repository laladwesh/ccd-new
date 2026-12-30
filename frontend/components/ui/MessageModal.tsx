"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import PersonPhoto from "./PersonPhoto";
import ToBeConfirmed from "./ToBeConfirmed";

export type Message = {
  id: string;
  name: string;
  role: string;
  photoAsset?: string;
  paragraphs: string[];
  sourceTruncationNote?: string;
};

export default function MessageModal({
  message,
  onClose,
}: {
  message: Message | undefined;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!message) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="message-modal-overlay" onClick={onClose} role="presentation">
      <div
        className="message-modal-panel"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`Message from ${message.name}`}
      >
        <button type="button" onClick={onClose} aria-label="Close" className="message-modal-close">
          <X size={22} strokeWidth={1.75} aria-hidden="true" />
        </button>

        <div className="message-modal-header">
          <PersonPhoto src={message.photoAsset} alt={message.name} size={72} />
          <div>
            <p className="type-h3">{message.name}</p>
            <p className="type-caption text-muted">{message.role}</p>
          </div>
        </div>

        <div className="message-modal-body">
          {message.paragraphs.map((p, i) => (
            <p className="type-body" style={{ whiteSpace: "pre-line", marginTop: i === 0 ? 0 : 16 }} key={i}>
              {p}
            </p>
          ))}
          {message.sourceTruncationNote && (
            <div style={{ marginTop: 16 }}>
              <ToBeConfirmed>{message.sourceTruncationNote}</ToBeConfirmed>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
