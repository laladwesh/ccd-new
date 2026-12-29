"use client";

import { createElement, useEffect, useRef, useState } from "react";

/**
 * Renders example text in a given type-token class, then reads back the
 * browser's actual computed font-family/font-size/font-weight — so the
 * specimen proves what is really rendering, not just what the CSS asks for.
 */
export default function ComputedReadout({
  token,
  className,
  tag = "div",
  sample,
}: {
  token: string;
  className: string;
  tag?: string;
  sample: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [computed, setComputed] = useState<string>("measuring…");

  useEffect(() => {
    if (!ref.current) return;
    const cs = getComputedStyle(ref.current);
    setComputed(
      `font-family: ${cs.fontFamily} | font-size: ${cs.fontSize} | font-weight: ${cs.fontWeight} | line-height: ${cs.lineHeight} | letter-spacing: ${cs.letterSpacing}`
    );
  }, []);

  return (
    <div className="specimen-row">
      <div className="specimen-meta">
        <span className="type-label">{token}</span>
        <span className="specimen-computed">{computed}</span>
      </div>
      {createElement(tag, { ref, className }, sample)}
    </div>
  );
}
