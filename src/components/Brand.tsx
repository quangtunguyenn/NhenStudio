/**
 * Logo chữ "Nhện Studio". Mọi kích thước tính theo em nên bản lớn ở Hero và bản nhỏ trên nav
 * có cùng tỉ lệ — nhờ vậy hiệu ứng thu nhỏ từ Hero vào nav khớp tuyệt đối.
 */
export function Brand({ className = "", split = false }: { className?: string; split?: boolean }) {
  return (
    <span className={`inline-flex items-baseline whitespace-nowrap font-serif font-normal italic leading-[1.15] ${className}`}>
      <span className="inline-flex overflow-hidden pb-[.08em] pr-[.06em]">
        {split ? [..."Nhện"].map((c, i) => <span key={i} className="br-l inline-block">{c}</span>) : "Nhện"}
      </span>
      <span className="br-s ml-[.28em] font-sans text-[.26em] font-semibold not-italic uppercase tracking-[.42em]">Studio</span>
    </span>
  );
}
