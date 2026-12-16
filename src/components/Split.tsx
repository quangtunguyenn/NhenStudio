// Tách chữ thành từng từ để animate. Dùng *từ* để nhấn serif nghiêng màu plum.
export function Split({ text, mask = true, cls = "w", accent = "text-plum" }: { text: string; mask?: boolean; cls?: string; accent?: string }) {
  return (
    <>
      {text.split("*").flatMap((part, i) =>
        part.split(/(\s+)/).filter(Boolean).map((t, j) =>
          /^\s+$/.test(t) ? (
            " "
          ) : (
            <span key={`${i}-${j}`} className={mask ? "inline-block overflow-hidden align-bottom pt-[.16em] -mt-[.16em] pb-[.24em] -mb-[.24em]" : "inline-block"}>
              <span className={`${cls} inline-block ${i % 2 ? `font-serif italic ${accent}` : ""}`}>{t}</span>
            </span>
          ),
        ),
      )}
    </>
  );
}