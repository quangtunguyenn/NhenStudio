"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, Flip, useGSAP } from "@/lib/gsap";
import { concepts, coverOf, groups, img, seasonTags, site, widePhotos, type Concept } from "@/data/site";
import { Photo } from "../Photo";
import { ConceptViewer } from "../ConceptViewer";
import { IconSnowflake } from "../Icons";

const match = (k: string, c: Concept) => k === "all" || (k.startsWith("tag:") ? !!c.tags?.includes(k.slice(4)) : c.group === k);
const count = (k: string) => concepts.filter((c) => match(k, c)).length;

// Khối 4x4 ô: 8 thẻ ghép khít (bento). Từ 5 thẻ trở lên dùng mẫu này.
const pattern = ["col-span-2 row-span-2", "row-span-2", "", "", "row-span-2", "col-span-2 row-span-2", "", ""];
const chips = [{ id: "all", title: "Tất cả" }, ...groups];

/**
 * Bộ lọc "Tất cả" không bày hết 27 concept: Noel (đang ưu đãi) lên đầu, khung lớn;
 * mỗi loại còn lại chỉ 1 concept đại diện, kèm nút "+N" mở đúng loại đó.
 */
const noel = concepts.filter((c) => c.tags?.includes("Noel"));
const pickKeys = ["sinhnhat", "beauty", "tag:Tết", "aodai", "bau", "tag:Cúc họa mi", "catinh", "couple", "tag:Trung Thu"];
const picks = pickKeys
  .map((k) => ({ k, c: concepts.find((c) => match(k, c)) }))
  .filter((p): p is { k: string; c: Concept } => !!p.c);
const overview = new Map<string, { order: number; span: string; key?: string; feature?: boolean }>([
  ...noel.map((c, i) => [c.title, { order: i, span: i === 0 ? "col-span-2 row-span-3" : "row-span-2", feature: i === 0 }] as const),
  ...picks.map(({ k, c }, i) => [c.title, { order: noel.length + i, span: i === 0 ? "col-span-2" : "row-span-2", key: k }] as const),
]);

export function Concepts() {
  const root = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const filterBar = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const chipRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const flipState = useRef<Flip.FlipState | null>(null);
  const gridH = useRef(0);
  const firstPill = useRef(true);
  const flipTl = useRef<gsap.core.Timeline | null>(null);
  const fadeNext = useRef(false);
  const target = useRef("all"); // bộ lọc người dùng chọn gần nhất (active chỉ đổi sau khi thẻ cũ mờ xong)
  const outTween = useRef<gsap.core.Tween | null>(null);
  const [active, setActive] = useState("all");
  const [view, setView] = useState<{ c: Concept; x: number; y: number } | null>(null);

  const activeMain = active.startsWith("tag:") ? "mua" : active;
  const isAll = active === "all";
  const shown = (c: Concept) => (isAll ? overview.has(c.title) : match(active, c));
  const visible = concepts.filter(shown);
  const pos = new Map(visible.map((c, i) => [c.title, i]));
  const bento = visible.length > 4;
  const full = Math.floor(visible.length / 8) * 8;
  const spanOf = (c: Concept) => {
    if (isAll) return overview.get(c.title)?.span ?? "";
    const i = pos.get(c.title);
    if (i === undefined) return "";
    if (!bento) return "row-span-2";
    return i < full ? pattern[i % 8] : "row-span-2";
  };
  const cols = isAll ? "md:grid-cols-4" : ["", "md:grid-cols-1 md:max-w-sm md:mx-auto", "md:grid-cols-2", "md:grid-cols-3", "md:grid-cols-4"][Math.min(visible.length, 4)] || "md:grid-cols-4";

  const choose = (k: string) => {
    if (k === target.current || !grid.current) return;
    const cards = gsap.utils.toArray<HTMLElement>(".cc-card", grid.current);
    target.current = k;
    if (k === active) { // quay lại đúng bộ lọc đang hiển thị khi thẻ đang mờ dần: huỷ chuyển cảnh
      outTween.current?.kill(); outTween.current = null; fadeNext.current = false;
      gsap.killTweensOf(cards); gsap.set(cards, { opacity: 1, scale: 1, y: 0 });
      return;
    }
    // Dọn sạch trạng thái trước khi chụp: hoàn tất Flip đang chạy dở, dừng các tween
    // xuất hiện / ẩn / intro, đưa mọi thẻ về trạng thái nghỉ. Nếu không, thẻ đang mờ dần
    // mà được chọn lại sẽ kẹt ở opacity 0.
    flipTl.current?.progress(1).kill();
    flipTl.current = null;
    outTween.current?.kill();
    outTween.current = null;
    fadeNext.current = false;
    gsap.killTweensOf(cards);
    gridH.current = grid.current.offsetHeight;
    // Chuyển từ/đến "Tất cả": hai bố cục khác hẳn nhau (12 thẻ lệch nhịp), Flip sẽ làm thẻ bay chồng chéo.
    // Thay bằng: thẻ cũ mờ dần -> đổi bộ lọc -> thẻ mới hiện lần lượt, chiều cao lưới co giãn mượt.
    if (k === "all" || active === "all") {
      const vis = cards.filter((el) => getComputedStyle(el).display !== "none");
      fadeNext.current = true;
      outTween.current = gsap.to(vis, { opacity: 0, y: -14, scale: 0.97, duration: 0.28, stagger: 0.018, ease: "power2.in", onComplete: () => { outTween.current = null; setActive(k); } });
      return;
    }
    gsap.set(cards, { opacity: 1, scale: 1, y: 0 });
    flipState.current = Flip.getState(cards);
    setActive(k);
  };

  // Giới thiệu khi cuộn tới
  useGSAP(() => {
    // Chữ CONCEPT lớn: từng chữ cái trồi lên, rồi trôi nhẹ khi cuộn để "chìm" xuống sau thanh bộ lọc
    gsap.fromTo(".cc-l", { yPercent: 105 }, { yPercent: 0, stagger: 0.06, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".cc-h", start: "top 85%" } });
    gsap.fromTo(".cc-big", { yPercent: -10 }, { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".cc-h", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.fromTo(".cc-fade", { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".cc-h", start: "top 80%" } });
    gsap.set(".cc-card", { opacity: 0, y: 80 });
    ScrollTrigger.create({ trigger: grid.current, start: "top 88%", once: true, onEnter: () => gsap.to(".cc-card", { opacity: 1, y: 0, duration: 1.1, stagger: 0.07, ease: "expo.out" }) });
    gsap.utils.toArray<HTMLElement>(".cc-blob").forEach((b, i) => gsap.to(b, { yPercent: i ? -40 : 40, ease: "none", scrollTrigger: { trigger: root.current, scrub: 1, start: "top bottom", end: "bottom top" } }));
  }, { scope: root });

  // Đổi bộ lọc: trượt pill + Flip sắp xếp lại thẻ.
  // Cố ý KHÔNG dùng useGSAP ở đây: useGSAP gom mọi lần lọc vào một context, và khi context
  // bị revert (Fast Refresh, remount) nó đảo ngược toàn bộ các Flip đã chạy, làm thẻ nhảy
  // về vị trí của bố cục cũ trong khi bộ lọc vẫn hiển thị lựa chọn mới.
  useLayoutEffect(() => {
    const main = active.startsWith("tag:") ? "mua" : active;
    const el = chipRefs.current[main];
    if (el && pill.current) {
      gsap.to(pill.current, { x: el.offsetLeft, y: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight, duration: firstPill.current ? 0 : 0.6, ease: "power3.out", overwrite: true });
      firstPill.current = false;
    }
    const st = flipState.current;
    const g = grid.current;
    if (!g) return;
    if (fadeNext.current) {
      fadeNext.current = false;
      const shownCards = gsap.utils.toArray<HTMLElement>(".cc-card", g).filter((el) => getComputedStyle(el).display !== "none");
      gsap.set(shownCards, { opacity: 0, y: 36, scale: 0.96 });
      g.style.height = "";
      const nh = g.offsetHeight;
      gsap.fromTo(g, { height: gridH.current }, { height: nh, duration: 0.6, ease: "power3.inOut", clearProps: "height", onComplete: () => ScrollTrigger.refresh() });
      gsap.to(shownCards, { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.055, delay: 0.12, ease: "expo.out" });
      const empty = g.querySelector(".cc-empty");
      if (empty) gsap.fromTo(empty, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: "expo.out" });
      return;
    }
    if (!st) return;
    flipState.current = null;
    g.style.minHeight = gridH.current + "px";
    flipTl.current = Flip.from(st, {
      duration: 0.9, ease: "power3.inOut", absolute: true, stagger: 0.035,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.6, y: 40 }, { opacity: 1, scale: 1, y: 0, duration: 0.7, delay: 0.25, stagger: 0.05, ease: "back.out(1.4)" }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.6, duration: 0.4 }),
      onComplete: () => { g.style.minHeight = ""; ScrollTrigger.refresh(); },
    });
    if (!concepts.some((c) => match(active, c))) {
      gsap.fromTo(g.querySelector(".cc-empty"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: "expo.out" });
    }
  }, [active]);

  // Bấm "+N": đổi bộ lọc rồi cuộn mượt để thanh bộ lọc nằm ngay dưới thanh nav
  const more = (k: string) => {
    choose(k);
    const el = filterBar.current;
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 104;
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.3, easing: (x: number) => 1 - Math.pow(1 - x, 4) });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  const chooseRef = useRef(choose);
  useEffect(() => { chooseRef.current = choose; });
  useEffect(() => {
    const h = (e: Event) => chooseRef.current((e as CustomEvent<string>).detail);
    window.addEventListener("filter-concepts", h);
    return () => window.removeEventListener("filter-concepts", h);
  }, []);

  useEffect(() => {
    const fit = () => { const el = chipRefs.current[activeMain]; if (el && pill.current) gsap.set(pill.current, { x: el.offsetLeft, y: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight }); };
    window.addEventListener("resize", fit);
    document.fonts?.ready.then(fit);
    return () => window.removeEventListener("resize", fit);
  }, [activeMain]);

  const open = (c: Concept, e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setView({ c, x: e.detail ? e.clientX : r.left + r.width / 2, y: e.detail ? e.clientY : r.top + r.height / 2 });
  };
  const book = (title: string) => {
    window.dispatchEvent(new CustomEvent("select-concept", { detail: title }));
    setView(null);
    setTimeout(() => (window.__lenis ? window.__lenis.scrollTo("#booking", { duration: 1.6 }) : document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" })), 150);
  };
  const tilt = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", String(((e.clientX - r.left) / r.width - 0.5) * 2));
    e.currentTarget.style.setProperty("--my", String(((e.clientY - r.top) / r.height - 0.5) * 2));
  };

  const emptyLabel = active.startsWith("tag:") ? active.slice(4) : chips.find((c) => c.id === active)?.title;

  return (
    <section ref={root} id="concept" className="relative overflow-hidden px-4 pb-12 pt-10 md:px-8 md:pb-14 md:pt-14">
      <div className="cc-blob pointer-events-none absolute -left-32 top-20 h-[26rem] w-[26rem] rounded-full bg-rose/50 blur-3xl" />
      <div className="cc-blob pointer-events-none absolute -right-32 top-[40rem] h-[26rem] w-[26rem] rounded-full bg-rose-deep/20 blur-3xl" />

      {/* Tiêu đề: chữ CONCEPT khổng lồ nhạt dần xuống đáy, thanh bộ lọc đè lên phần chân chữ */}
      <h2 className="cc-h relative mx-auto max-w-6xl text-center">
        <span className="sr-only">Chọn concept của riêng bạn</span>
        <span aria-hidden className="cc-big flex justify-center overflow-hidden pt-[.04em] font-sans text-[18vw] md:text-[clamp(3.6rem,15.5vw,14rem)] font-bold uppercase leading-[.86] tracking-[-.045em]">
          {"CONCEPT".split("").map((ch, i) => (
            <span key={i} className="cc-l inline-block bg-gradient-to-b from-plum from-10% via-rose-deep/55 via-55% to-transparent to-90% bg-clip-text pb-[.08em] text-transparent">{ch}</span>
          ))}
        </span>
      </h2>

      {/* Bộ lọc — kéo lên đè vào chân chữ CONCEPT */}
      <div ref={filterBar} className="cc-fade relative z-10 mx-auto mt-0 md:-mt-[clamp(1.4rem,4.2vw,3.8rem)] max-w-6xl">
        {/* Mobile: chip xuống dòng, hiện đủ mọi bộ lọc (không phải vuốt ngang); desktop: một hàng */}
        <div className="mx-auto flex w-full max-w-full rounded-[1.6rem] border no-scrollbar md:w-fit md:overflow-x-auto md:rounded-full border-white/80 bg-white/70 p-1.5 shadow-[0_10px_30px_-12px_rgba(217,100,143,.35)] backdrop-blur">
          <div className="relative flex w-full flex-wrap justify-center gap-1 md:w-auto md:flex-nowrap">
            <span ref={pill} className="absolute left-0 top-0 h-0 w-0 rounded-full bg-plum shadow-md" />
            {chips.map((c) => {
              const on = activeMain === c.id;
              return (
                <button key={c.id} ref={(el) => { chipRefs.current[c.id] = el; }} onClick={() => choose(c.id)} aria-pressed={on}
                  className={`relative z-10 shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[12.5px] font-semibold md:px-4 md:py-2.5 md:text-[13px] transition-colors duration-300 ${on ? "text-white" : "text-plum hover:text-rose-deep"}`}>
                  {c.title}
                </button>
              );
            })}
          </div>
        </div>
        <div className={`grid transition-all duration-500 ${activeMain === "mua" ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
          <div className="overflow-hidden">
            <div className="mx-auto flex w-full flex-wrap justify-center gap-2 px-1 py-1 no-scrollbar md:w-fit md:flex-nowrap md:overflow-x-auto">
              {[{ k: "mua", t: "Tất cả mùa" }, ...seasonTags.map((t) => ({ k: "tag:" + t, t }))].map(({ k, t }) => (
                <button key={k} onClick={() => choose(k)} tabIndex={activeMain === "mua" ? 0 : -1}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${active === k ? "border-rose-deep bg-rose-deep text-white" : "border-plum/25 text-plum hover:border-rose-deep"}`}>
                  {t}{k.startsWith("tag:") && count(k) === 0 && <span className="ml-1 font-normal opacity-60">· sắp có</span>}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lưới bento */}
      <div ref={grid} className={`relative mx-auto mt-10 grid max-w-6xl grid-flow-dense auto-rows-[clamp(8.5rem,38vw,12rem)] grid-cols-2 gap-3 md:auto-rows-[11rem] md:gap-4 lg:auto-rows-[12.5rem] ${bento ? "md:grid-cols-4" : cols}`}>
        {concepts.map((c) => {
          const cover = coverOf(c);
          const alt = c.photos.filter((p) => p !== cover && !widePhotos.has(p))[0] ?? cover;
          const show = shown(c);
          const ov = isAll ? overview.get(c.title) : undefined;
          const extra = ov?.key ? count(ov.key) - 1 : 0;
          // Khung ngang thấp (2 cột × 1 hàng): ảnh dọc bị cắt mất đầu -> ghép 3 ảnh dọc cạnh nhau, giữ trọn khuôn mặt
          const strip = show && spanOf(c) === "col-span-2" ? c.photos.filter((p) => !widePhotos.has(p)).slice(0, 3) : null;
          return (
            <button key={c.title} onClick={(e) => open(c, e)} onMouseMove={tilt} onMouseLeave={(e) => { e.currentTarget.style.setProperty("--mx", "0"); e.currentTarget.style.setProperty("--my", "0"); }}
              aria-label={`Xem concept ${c.title}`} style={{ order: ov?.order ?? 0 }}
              className={`cc-card group relative overflow-hidden rounded-[1.5rem] bg-mist text-left shadow-[0_20px_40px_-24px_rgba(107,39,72,.55)] outline-none focus-visible:ring-4 focus-visible:ring-rose-deep/60 md:rounded-[2rem] ${show ? spanOf(c) : "hidden"}`}>
              <div className="absolute inset-0 transition-transform duration-500 ease-out will-change-transform [transform:scale(1.08)_translate(calc(var(--mx,0)*-10px),calc(var(--my,0)*-10px))] group-hover:[transform:scale(1.16)_translate(calc(var(--mx,0)*-14px),calc(var(--my,0)*-14px))]">
                {strip ? (
                  <div className="absolute inset-0 grid grid-cols-3 gap-[3px] [&_img]:object-[50%_12%]">
                    {strip.map((p, k) => <Photo key={k} i={k} src={img(p)} label={k ? undefined : c.title} className="h-full w-full" />)}
                  </div>
                ) : (
                  <>
                    <Photo i={0} src={img(cover)} label={c.title} className="absolute inset-0 h-full w-full" />
                    <Photo i={1} src={img(alt)} className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                  </>
                )}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute left-3 top-3 rounded-full bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-plum backdrop-blur md:left-4 md:top-4">
                {c.tags?.[0] ?? groups.find((g) => g.id === c.group)?.title}
              </span>
              {ov?.feature && (
                <span className="absolute left-3 top-12 rounded-full bg-plum px-3.5 py-1.5 text-xs font-bold text-blush shadow-lg md:left-4 md:top-14 md:text-sm">
                  <IconSnowflake className="mr-1.5 inline h-4 w-4 -translate-y-px text-rose" />Ưu đãi Noel <span className="font-serif text-base italic text-rose md:text-lg">899K</span>
                </span>
              )}
              {extra > 0 && (
                <span role="button" tabIndex={0} aria-label={`Xem thêm ${extra} concept`}
                  onClick={(e) => { e.stopPropagation(); more(ov!.key!); }}
                  onKeyDown={(e) => { if (e.key === "Enter") { e.stopPropagation(); e.preventDefault(); more(ov!.key!); } }}
                  className="absolute bottom-4 right-4 z-10 rounded-full border border-white/50 bg-white/20 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-plum md:bottom-5 md:right-5">
                  +{extra}
                </span>
              )}
              <span className="absolute right-3 top-3 flex h-9 w-9 -translate-y-2 scale-75 items-center justify-center rounded-full bg-white text-plum opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 md:right-4 md:top-4">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M7 17L17 7M9 7h8v8" /></svg>
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4 text-white md:p-5">
                <h3 className={`font-serif font-normal italic leading-tight ${ov?.feature ? "text-3xl md:text-5xl" : "text-xl md:text-2xl"} ${extra > 0 ? "pr-16" : ""}`}>{c.title}</h3>
                <p className="mt-1 max-h-0 overflow-hidden text-xs text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-12 group-hover:opacity-100">{c.blurb}</p>
                <span className="mt-1.5 block text-[11px] font-semibold uppercase tracking-wider text-rose">{c.photos.length} ảnh</span>
              </div>
            </button>
          );
        })}
        {visible.length === 0 && (
          <div className="cc-empty col-span-full row-span-3 flex flex-col items-center justify-center rounded-[2rem] border border-dashed border-plum/30 bg-white/50 p-8 text-center">
            <p className="font-serif text-3xl italic text-plum">Concept {emptyLabel}</p>
            <p className="mt-3 max-w-md text-ink/65">Nhện đang cập nhật ảnh mẫu cho concept này. Nhắn Nhện để xem bộ ảnh đầy đủ và được tư vấn ngay nhé.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href={site.zalo} target="_blank" rel="noreferrer" className="rounded-2xl bg-plum px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white">Nhắn Zalo</a>
              <button onClick={() => choose("all")} className="rounded-2xl border border-plum/40 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-plum">Xem tất cả</button>
            </div>
          </div>
        )}
      </div>

      {view && <ConceptViewer concept={view.c} origin={{ x: view.x, y: view.y }} onClose={() => setView(null)} onBook={book} />}
    </section>
  );
}