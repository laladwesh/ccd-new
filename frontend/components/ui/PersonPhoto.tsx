import { withBase } from "../../lib/basePath";

export default function PersonPhoto({ src, alt, size = 96 }: { src?: string; alt: string; size?: number }) {
  if (!src) {
    return (
      <div
        className="type-caption flex items-center justify-center text-center rounded-full border border-rule text-muted bg-band shrink-0"
        style={{ width: size, height: size, padding: 8 }}
      >
        Photo to be supplied
      </div>
    );
  }
  return (
    <img
      src={encodeURI(withBase(src))}
      alt={alt}
      width={size}
      height={size}
      className="rounded-full object-cover ring-1 ring-rule shrink-0"
      style={{ width: size, height: size }}
    />
  );
}
