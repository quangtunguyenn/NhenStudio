"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { groups, img, widePhotos, type Concept } from "@/data/site";
import { Photo } from "./Photo";

type Props = { concept: Concept; origin: { x: number; y: number }; onClose: () => void; onBook: (title: string) => void };

export function ConceptViewer({ concept, origin, onClose, onBook }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const drag = useRef<number | null>(null);
  const [idx, setIdx] = useState({ cur: 0, prev: 0 });
  const [mode, setMode] = useState<"slide" | "grid">("slide");
  const photos = concept.photos;
  const n = photos.length;
  const group = groups.find((g) => g.id === concept.group)?.title;

  const go = useCallback((d: number) => setIdx((s) => ({ cur: (s.cur + d + n) % n, prev: s.cur })), [n]);
  const goTo = (k: number) => setIdx((s) => ({ cur: k, prev: s.cur }));

  const closeWith = useCallback((cb: () => void) => {
    if (closing.current) return;
    closing.current = true;
    gsap.to(".vw-in", { y: 20, opacity: 0, duration: 0.3, stagger: 0.03 });
    gsap.to(root.current, { clipPath: `circle(0px at ${origin.x}px ${origin.y}px)`, duration: 0.85, delay: 0.15, ease: "power3.inOut", onComplete: cb });
  }, [origin.x, origin.y]);

  // Khóa cuộn trang + phím tắt
  useEffect(() => {
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeWith(onClose);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); window.__lenis?.start(); document.documentElement.style.overflow = ""; };
  }, [closeWith, onClose, go]);

  // Mở: vòng tròn loang ra từ điểm bấm
  useGSAP(() => {
    gsap.fromTo(root.current, { clipPath: `circle(0px at ${origin.x}px ${origin.y}px)` }, { clipPath: `circle(150% at ${origin.x}px ${origin.y}px)`, duration: 1.1, ease: "power3.inOut" });
    gsap.fromTo(".vw-in", { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.9, delay: 0.55, ease: "expo.out" });
  }, { scope: root });

  // Coverflow 3D
  useGSAP(() => {
    if (mode !== "slide") return;
    const slides = gsap.utils.toArray<HTMLElement>(".vw-slide");
    slides.forEach((s, k) => {
      let d = k - idx.cur;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      const a = Math.abs(d);
      const sw = s.offsetWidth;
      const x = d === 0 ? 0 : Math.sign(d) * (sw * 0.62 + (a - 1) * sw * 0.3);
      gsap.to(s, {
        xPercent: -50, yPercent: -50, x, scale: Math.max(0.5, 1 - a * 0.17), rotateY: Math.max(-40, Math.min(40, -d * 30)),
        opacity: a > 3 ? 0 : 1 - a * 0.2, filter: `brightness(${1 - Math.min(a, 3) * 0.16})`, zIndex: 50 - a,
        pointerEvents: a > 3 ? "none" : "auto", duration: 0.95, ease: "power3.out", overwrite: "auto",
      });
    });
    // Chỉ cuộn NGANG dải ảnh nhỏ. Không dùng scrollIntoView: nó cuộn cả các khung cha (kể cả khung overflow-hidden
    // chứa ảnh 3D tràn ra ngoài) -> toàn bộ trình xem bị đẩy lệch sang trái khi tới các ảnh cuối.
    const st = strip.current, on = st?.querySelector<HTMLElement>("[data-on=true]");
    if (st && on) st.scrollTo({ left: st.scrollLeft + on.getBoundingClientRect().left - st.getBoundingClientRect().left - (st.clientWidth - on.offsetWidth) / 2, behavior: "smooth" });
  }, { scope: root, dependencies: [idx.cur, mode, n] });

  useGSAP(() => {
    if (mode === "grid") gsap.fromTo(".vw-g", { y: 60, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, stagger: 0.04, duration: 0.8, ease: "expo.out" });
  }, { scope: root, dependencies: [mode] });

  const ratios = ["2/3", "3/4", "2/3", "1/1", "3/4"];

  return (
    <div ref={root} role="dialog" aria-modal="true" aria-label={concept.title} className="fixed inset-0 z-[90] overflow-clip bg-plum text-blush" style={{ clipPath: `circle(0px at ${origin.x}px ${origin.y}px)` }}>
      {/* Nền mờ theo ảnh đang xem */}
      <div className="absolute inset-0 overflow-clip">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img(photos[idx.prev])} alt="" className="absolute inset-0 h-full w-full scale-125 object-cover opacity-50 blur-3xl" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={idx.cur} src={img(photos[idx.cur])} alt="" className="absolute inset-0 h-full w-full scale-125 object-cover opacity-50 blur-3xl [animation:vwfade_.9s_ease_both]" />
        <div className="absolute inset-0 bg-gradient-to-b from-plum/75 via-plum/25 to-plum/85" />
      </div>

      {/* Đầu trang */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-4 p-4 md:p-8">
        <div className="vw-in min-w-0">
          <p className="text-[10px] font-semibold uppercase leading-snug tracking-[.2em] text-rose md:text-[11px] md:tracking-[.3em]">{group}{concept.tags?.[0] ? ` · ${concept.tags[0]}` : ""}</p>
          <h3 className="mt-1 font-serif text-3xl font-normal italic leading-none md:text-5xl">{concept.title}</h3>
          <p className="mt-2 hidden max-w-md text-sm text-blush/70 md:block">{concept.blurb}</p>
        </div>
        <div className="vw-in flex shrink-0 items-center gap-2">
          <div className="flex rounded-full bg-white/15 p-1 text-[11px] font-semibold backdrop-blur md:text-xs">
            {([["slide", "Trình chiếu"], ["grid", "Lưới ảnh"]] as const).map(([m, l]) => (
              <button key={m} onClick={() => setMode(m)} className={`whitespace-nowrap rounded-full px-2.5 py-2 transition md:px-3.5 ${mode === m ? "bg-blush text-plum" : "text-blush/80 hover:text-white"}`}>{l}</button>
            ))}
          </div>
          <button onClick={() => closeWith(onClose)} aria-label="Đóng" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur md:h-11 md:w-11 transition hover:bg-white/30">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
      </div>

      {mode === "slide" ? (
        <>
          <div ref={stage} className="absolute inset-x-0 top-24 bottom-44 z-10 touch-pan-y select-none md:top-28 md:bottom-40" style={{ perspective: "1400px" }}
            onPointerDown={(e) => { drag.current = e.clientX; }}
            onPointerUp={(e) => { if (drag.current !== null && Math.abs(e.clientX - drag.current) > 50) go(e.clientX < drag.current ? 1 : -1); drag.current = null; }}>
            {photos.map((p, k) => {
              const wide = widePhotos.has(p);
              return (
                <button key={p} onClick={() => k !== idx.cur && goTo(k)} aria-label={`Ảnh ${k + 1}`}
                  className="vw-slide absolute left-1/2 top-1/2 h-full max-h-[640px] overflow-hidden rounded-[1.75rem] bg-plum shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)]" style={{ aspectRatio: "2/3", maxWidth: "80vw" }}>
                  {wide && <Photo i={k} src={img(p)} eager className="absolute inset-0 h-full w-full scale-125 opacity-70 blur-xl" />}
                  {wide ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={img(p)} alt={concept.title} draggable={false} className="absolute inset-x-0 top-1/2 w-full -translate-y-1/2" />
                  ) : (
                    <Photo i={k} src={img(p)} label={concept.title} eager={Math.abs(k - idx.cur) <= 2} className="h-full w-full" />
                  )}
                </button>
              );
            })}
          </div>
          <button onClick={() => go(-1)} aria-label="Ảnh trước" className="vw-in absolute left-3 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 backdrop-blur transition hover:bg-white/30 md:left-8">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button onClick={() => go(1)} aria-label="Ảnh sau" className="vw-in absolute right-3 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 backdrop-blur transition hover:bg-white/30 md:right-8">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </>
      ) : (
        <div data-lenis-prevent className="absolute inset-x-0 bottom-0 top-28 z-10 overflow-y-auto px-4 pb-28 md:top-44 md:px-8">
          <div className="mx-auto max-w-6xl columns-2 gap-3 md:columns-4 md:gap-4">
            {photos.map((p, k) => (
              <button key={p} onClick={() => { goTo(k); setMode("slide"); }} className="vw-g group relative mb-3 block w-full overflow-hidden rounded-2xl md:mb-4" style={{ aspectRatio: ratios[k % ratios.length] }}>
                <Photo i={k} src={img(p)} className="h-full w-full transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 bg-plum/0 transition-colors group-hover:bg-plum/25" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Chân trang: đếm ảnh, filmstrip, CTA */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-3 bg-gradient-to-t from-plum via-plum/70 to-transparent px-4 pb-4 pt-10 md:flex-row md:justify-between md:gap-6 md:px-8 md:pb-7">
        <p className="vw-in hidden font-serif text-3xl italic md:block">{String(idx.cur + 1).padStart(2, "0")}<span className="text-lg text-rose"> / {String(n).padStart(2, "0")}</span></p>
        {mode === "slide" && (
          <div ref={strip} className="vw-in no-scrollbar flex max-w-full gap-2 overflow-x-auto md:max-w-[55vw]">
            {photos.map((p, k) => (
              <button key={p} data-on={k === idx.cur} onClick={() => goTo(k)} aria-label={`Ảnh ${k + 1}`}
                className={`relative h-14 w-10 shrink-0 overflow-hidden rounded-lg transition-all duration-300 md:h-16 md:w-12 ${k === idx.cur ? "scale-110 ring-2 ring-rose" : "opacity-60 hover:opacity-100"}`}>
                <Photo i={k} src={img(p)} className="h-full w-full" />
              </button>
            ))}
          </div>
        )}
        <button onClick={() => closeWith(() => onBook(concept.title))} className="vw-in shrink-0 rounded-2xl bg-blush px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-plum shadow-lg transition hover:bg-white">
          Đặt concept này →
        </button>
      </div>
    </div>
  );
}