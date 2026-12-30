"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { withBase } from "../../lib/basePath";

export default function ImageGallery({
  images,
}: {
  images: Array<{ src: string; alt: string }>;
}) {
  const [index, setIndex] = useState(0);

  if (images.length === 0) return null;

  const goPrev = () => setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const goNext = () => setIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <div className="image-gallery">
      <div className="image-gallery-frame">
        <img
          src={withBase(images[index].src)}
          alt={images[index].alt}
          className="image-gallery-img"
        />
      </div>

      <div className="image-gallery-controls">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous image"
          className="image-gallery-btn"
        >
          <ChevronLeft size={22} strokeWidth={1.75} aria-hidden="true" />
        </button>

        <div className="image-gallery-dots">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show image ${i + 1}: ${img.alt}`}
              className={`image-gallery-dot${i === index ? " is-active" : ""}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next image"
          className="image-gallery-btn"
        >
          <ChevronRight size={22} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <p className="type-caption text-muted mt-2">{images[index].alt}</p>
    </div>
  );
}
