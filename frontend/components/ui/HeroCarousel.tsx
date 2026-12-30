"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { withBase } from "../../lib/basePath";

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

  const goPrev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const goNext = () => setIndex((i) => (i + 1) % images.length);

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
            backgroundImage: `url('${withBase(img.src)}')`,
            opacity: i === index ? 1 : 0,
          }}
          role="img"
          aria-label={img.alt}
          aria-hidden={i !== index}
        />
      ))}

      <div className="hidden md:flex absolute inset-x-0 bottom-4 z-[2] items-center px-4">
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

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={goPrev}
            className="flex items-center justify-center w-14 h-14 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
          >
            <ChevronLeft size={32} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={goNext}
            className="flex items-center justify-center w-14 h-14 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
          >
            <ChevronRight size={32} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
