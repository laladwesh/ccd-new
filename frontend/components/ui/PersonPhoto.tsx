export default function PersonPhoto({ src, alt, size = 96 }: { src?: string; alt: string; size?: number }) {
  if (!src) {
    return (
      <div
        className="type-caption"
        style={{
          width: size,
          height: size,
          border: "1px solid var(--color-rule)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "var(--color-muted)",
          padding: 8,
        }}
      >
        Photo to be supplied
      </div>
    );
  }
  return (
    <img
      src={encodeURI(src)}
      alt={alt}
      width={size}
      height={size}
      style={{ width: size, height: size, objectFit: "cover" }}
    />
  );
}
