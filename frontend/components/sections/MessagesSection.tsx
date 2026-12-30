"use client";

import { useState } from "react";
import PersonPhoto from "../ui/PersonPhoto";
import MessageModal, { type Message } from "../ui/MessageModal";

// Fixed character budgets (not word counts) so every card's preview comes out
// the same length regardless of how long individual words happen to be —
// no min-height/alignment hack needed between cards of differing text.
const START_CHARS = 110;
const END_CHARS = 90;

function trimToWordBoundary(text: string, fromEnd: boolean) {
  const cut = fromEnd ? text.lastIndexOf(" ") : text.indexOf(" ");
  if (cut === -1) return text;
  return fromEnd ? text.slice(0, cut) : text.slice(cut + 1);
}

function buildPreview(paragraphs: string[]) {
  // Drop the final sign-off line ("With Best Wishes, ...") — not useful as a teaser.
  const text = paragraphs.slice(0, -1).join(" ").trim();
  if (text.length <= START_CHARS + END_CHARS) {
    return text;
  }
  const start = trimToWordBoundary(text.slice(0, START_CHARS), true);
  const end = trimToWordBoundary(text.slice(-END_CHARS), false);
  return `${start} ... ${end}`;
}

export default function MessagesSection({ messages }: { messages: Message[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const active = messages.find((m) => m.id === openId);

  return (
    <>
      <div className="message-card-grid">
        {messages.map((m) => (
          <div className="message-card" key={m.id}>
            <p className="type-body message-card-excerpt">{buildPreview(m.paragraphs)}</p>
            <button
              type="button"
              className="btn btn-primary mt-6"
              onClick={() => setOpenId(m.id)}
            >
              Read More
            </button>
            <div className="message-card-person mt-8">
              <PersonPhoto src={m.photoAsset} alt={m.name} size={56} />
              <div>
                <p className="type-body font-semibold">{m.name}</p>
                <p className="type-caption text-muted">{m.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <MessageModal message={active} onClose={() => setOpenId(null)} />
    </>
  );
}
