"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { img, site } from "@/data/site";
import { IconSparkle } from "../Icons";
import { Magnetic } from "../Magnetic";
import { Photo } from "../Photo";
import { SectionHead } from "../SectionHead";
import { IconArrow } from "../Icons";

const PRICE = 1199000;
const items = [
  { t: "Makeup chuyên nghiệp", d: "Trang điểm theo tông và phong cách của concept bạn chọn.", i: "m8.53 11.112l5.806 5.807a.5.5 0 0 1 0 .708l-5.088 5.089a1 1 0 0 1-1.417 0l-5.098-5.1a1 1 0 0 1 0-1.416l5.088-5.088a.5.5 0 0 1 .708 0M13.594 7.495l4.357 4.357a.5.5 0 0 1 0 .708l-3.987 3.987l-5.065-5.065l3.987-3.987a.5.5 0 0 1 .708 0M21.26 7.803l-3.68 3.68l-3.617-3.618l6.724-6.724a.512.512 0 0 1 .874.361v5.58c-.002.27-.11.53-.3.72" },
  { t: "Làm tóc theo concept", d: "Tạo kiểu tóc hợp trang phục và bối cảnh từng set chụp.", i: "", img: "/img/icons/woman-hair.png" },
  { t: "Phụ kiện & đạo cụ", d: "Phụ kiện, đạo cụ và bối cảnh đã chuẩn bị sẵn theo concept.", i: "M10.5 10.5h3v3h-3zM10.5 11L4 7v10l6.5-4M13.5 11L20 7v10l-6.5-4M11 13.5L9 20M13 13.5l2 6.5" },
  { t: "Toàn bộ file gốc", d: "Nhận đầy đủ file gốc sau buổi chụp để lưu giữ trọn vẹn.", i: "M7 3h14v14M3 7h14v14H3zM3 17l4-4 3 3 2-2 5 5M12.5 11h.01" },
];

export function Pricing() {
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const dark = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(".pr2-h .w", { yPercent: 110 }, { yPercent: 0, stagger: 0.06, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".pr2-h", start: "top 85%" } });
    const tl = gsap.timeline({ scrollTrigger: { trigger: card.current, start: "top 78%" } });
    tl.fromTo(card.current, { y: 120, opacity: 0, rotateX: 14 }, { y: 0, opacity: 1, rotateX: 0, duration: 1.4, ease: "expo.out" })
      .fromTo(".pr2-dark", { clipPath: "inset(0 100% 0 0 round 2rem)" }, { clipPath: "inset(0 0% 0 0 round 2rem)", duration: 1.2, ease: "expo.inOut" }, 0.15)
      .fromTo(".pr2-rise", { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.9, ease: "power3.out" }, 0.6)
      .fromTo(".pr2-row", { x: 40, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.1, duration: 0.9, ease: "power3.out" }, 0.5)
      .fromTo(".pr2-line", { scaleX: 0 }, { scaleX: 1, stagger: 0.1, duration: 1, ease: "expo.out" }, 0.7)
      .fromTo(".pr2-photo", { scale: 0.6, rotate: -20, opacity: 0 }, { scale: 1, rotate: (i) => [-8, 6][i], opacity: 1, stagger: 0.12, duration: 1.1, ease: "back.out(1.5)" }, 0.8)
      .fromTo(".pr2-promo", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, 1);
    gsap.to(".pr2-badge", { rotate: 360, duration: 22, repeat: -1, ease: "none" });
    gsap.to(".pr2-photo", { yPercent: -12, ease: "none", scrollTrigger: { trigger: card.current, start: "top bottom", end: "bottom top", scrub: true } });
  }, { scope: root });

  // Nghiêng 3D nhẹ + đốm sáng chạy theo chuột trên nền plum
  const move = (e: React.MouseEvent) => {
    if (!card.current || !dark.current) return;
    const r = card.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(card.current, { rotateY: px * 5, rotateX: -py * 5, duration: 0.8, ease: "power3.out" });
    const d = dark.current.getBoundingClientRect();
    dark.current.style.setProperty("--mx", `${e.clientX - d.left}px`);
    dark.current.style.setProperty("--my", `${e.clientY - d.top}px`);
  };

  return (
    <section ref={root} id="pricing" className="relative overflow-hidden px-4 py-16 md:px-6 md:py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-rose/40 blur-3xl" />

      <SectionHead stack lines={["Một mức giá,", "*trọn vẹn* mọi thứ"]} hCls="pr2-h" fadeCls="pr2-hf" className="mb-10 md:mb-14" />

      <div style={{ perspective: "1600px" }}>
        <div ref={card} onMouseMove={move} onMouseLeave={() => gsap.to(card.current, { rotateX: 0, rotateY: 0, duration: 1, ease: "power3.out" })}
          className="relative mx-auto grid max-w-6xl gap-3 rounded-[2.5rem] border border-white/80 bg-white/70 p-3 shadow-[0_60px_120px_-50px_rgba(107,39,72,.55)] backdrop-blur-xl lg:grid-cols-[1.05fr_1fr]"
          style={{ transformStyle: "preserve-3d" }}>

          {/* Cột giá */}
          <div ref={dark} className="pr2-dark group relative overflow-hidden rounded-[2rem] bg-plum p-8 text-blush md:p-12"
            style={{ backgroundImage: "radial-gradient(420px circle at var(--mx,70%) var(--my,20%), rgba(217,100,143,.55), transparent 60%)" }}>
            <div className="grain pointer-events-none absolute inset-0 opacity-60" />

            {/* Dấu tròn xoay */}
            <svg viewBox="0 0 120 120" className="pr2-badge absolute right-6 top-6 hidden h-24 w-24 sm:block text-rose/70 md:right-10 md:top-10 md:h-28 md:w-28" aria-hidden>
              <defs><path id="pr2-c" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs>
              <text fontSize="10" fontWeight="600" fill="currentColor"><textPath href="#pr2-c" textLength="286" lengthAdjust="spacing">TRỌN GÓI · NHỆN STUDIO · TRỌN GÓI · NHỆN STUDIO ·</textPath></text>
            </svg>
            <span className="absolute right-[3.95rem] top-[3.95rem] hidden font-serif sm:block text-2xl italic text-rose md:right-[5.05rem] md:top-[5.05rem]" aria-hidden><IconSparkle className="h-6 w-6" /></span>

            <div className="pr2-rise relative mt-16 md:mt-20">
              <h3 className="mb-4 font-serif text-4xl font-light italic text-rose md:text-5xl">Trọn gói</h3>
              <div className="flex items-start font-serif font-light leading-none tracking-tight">
                <span className="text-[clamp(3.6rem,8.5vw,6.8rem)]">{PRICE.toLocaleString("vi-VN")}</span>
                <span className="ml-1 mt-2 text-2xl text-rose md:text-3xl">đ</span>
              </div>
              <p className="mt-3 text-sm text-blush/70">/ concept — đã gồm makeup, làm tóc, phụ kiện và toàn bộ file gốc.</p>
            </div>

            <div className="pr2-rise relative mt-10 flex flex-wrap items-center gap-4">
              <Magnetic>
                <a href="#booking" className="group/b relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-blush px-7 py-4 text-xs font-bold uppercase tracking-wider text-plum shadow-[0_18px_40px_-14px_rgba(0,0,0,.6)]">
                  <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/70 [animation:shine_3.2s_ease-in-out_infinite]" />
                  <span className="relative">Đặt lịch gói này</span> <IconArrow className="relative h-4 w-4 transition-transform group-hover/b:translate-x-1" />
                </a>
              </Magnetic>
              <a href={`tel:${site.phone}`} className="text-sm text-blush/80 underline decoration-rose/50 underline-offset-[6px] transition hover:text-white">Gọi {site.phone}</a>
            </div>

            {/* Ảnh minh hoạ */}
            <div className="pointer-events-none relative mt-12 hidden h-44 sm:block">
              <div className="pr2-photo absolute bottom-0 left-2 w-32 overflow-hidden rounded-2xl border-4 border-blush/90 shadow-2xl"><Photo i={0} src={img("/img/c/ao-dai-2/5.webp")} className="aspect-[3/4] w-full" /></div>
              <div className="pr2-photo absolute bottom-3 left-32 w-32 overflow-hidden rounded-2xl border-4 border-blush/90 shadow-2xl"><Photo i={1} src={img(6)} className="aspect-[3/4] w-full" /></div>
            </div>
          </div>

          {/* Cột quyền lợi */}
          <div className="flex flex-col rounded-[2rem] p-6 md:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[.3em] text-plum/60">Đã bao gồm</p>
            <ul className="mt-4">
              {items.map((it, k) => (
                <li key={it.t} className="pr2-row group relative flex gap-5 py-6">
                  <span className="pr2-line absolute inset-x-0 bottom-0 h-px origin-left bg-plum/15" />
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose/25 text-rose-deep ring-1 ring-rose/40 transition-all duration-500 group-hover:-rotate-6 group-hover:bg-plum group-hover:text-rose">
                    {"img" in it && it.img ? (
                      <span aria-hidden className="block h-5 w-5 bg-current" style={{ maskImage: `url(${it.img})`, WebkitMaskImage: `url(${it.img})`, maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }} />
                    ) : (
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={it.i} /></svg>
                    )}
                  </span>
                  <span className="flex-1">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="font-serif text-xl md:text-2xl">{it.t}</span>
                      <span className="font-serif text-sm italic text-plum/40">0{k + 1}</span>
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink/60">{it.d}</span>
                  </span>
                </li>
              ))}
            </ul>

            {/* Ưu đãi Noel đang chạy */}
            <a href="#offer" className="pr2-promo group mt-auto flex items-center gap-4 overflow-hidden rounded-2xl bg-gradient-to-r from-[#8e1b3a] to-plum p-4 pr-5 text-blush transition-transform hover:-translate-y-0.5 md:mt-8">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10"><span aria-hidden className="block h-7 w-7 bg-white [mask:url(/img/icons/christmas-tree.png)_center/contain_no-repeat]" /></span>
              <span className="flex-1 leading-tight">
                <span className="block text-[10px] font-bold uppercase tracking-[.25em] text-rose">Đang ưu đãi Noel</span>
                <span className="mt-1 block text-sm">Concept Noel chỉ <span className="font-serif text-xl italic text-white">899K</span> / concept</span>
              </span>
              <IconArrow className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
