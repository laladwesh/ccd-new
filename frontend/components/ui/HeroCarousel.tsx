"use client";

import { useEffect, useRef, useState } from "react";

export default function HeroCarousel({ images }: { images: Array<{ src: string; alt: string }> }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (paused || reducedMotion.current) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 5000);
    return () => clearInterval(id);
  }, [paused, images.length]);

  return (
    <div
      className="hero-photo hero-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {images.map((img, i) => (
        <div
          key={img.src}
          className="hero-carousel-slide"
          style={{
            backgroundImage: `url('${img.src}')`,
            opacity: i === index ? 1 : 0,
          }}
          role="img"
          aria-label={img.alt}
          aria-hidden={i !== index}
        />
      ))}
      <div className="hero-carousel-dots" role="tablist" aria-label="Hero image slides">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Show slide ${i + 1} of ${images.length}`}
            className={i === index ? "is-active" : undefined}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
