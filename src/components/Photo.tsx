const grads = [
  "linear-gradient(160deg,#f9d4e1,#e9a5c0 55%,#c97a9c)",
  "linear-gradient(160deg,#fde8ef,#f5c2d4 50%,#e3a1ba)",
  "linear-gradient(160deg,#f6dfe9,#d9b4c8 55%,#b98aa6)",
];

// Ảnh thật (src) có nền gradient pastel hiện trong lúc tải.
export function Photo({ i = 0, src, label, className = "", eager = false }: { i?: number; src?: string; label?: string; className?: string; eager?: boolean }) {
  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden ${className}`} style={{ background: grads[i % grads.length] }}>
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={label ?? ""} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" />
      )}
    </div>
  );
}