"use client";
import { useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { site } from "@/data/site";
import { Split } from "../Split";
import { Magnetic } from "../Magnetic";
import { Brand } from "../Brand";
import { IconArrow, IconSnowflake, IconSparkle } from "../Icons";

// Cỡ chữ logo lớn — dùng chung cho ô giữ chỗ (slot) và lớp chữ bay (fly) để hai bên trùng khít.
const BIG = "text-[clamp(3.6rem,16.5vw,12rem)]";

/**
 * Hero ghim (pin) màn hình, thứ tự xuất hiện:
 *  0. Ban đầu chỉ có chữ "Nhện Studio" lớn giữa màn hình (chưa có ảnh, chưa có CTA)
 *  1. Vừa cuộn: chữ lập tức thu nhỏ bay vào logo trên nav (chạy theo thời gian, không theo tốc độ cuộn)
 *  2. Cuộn tiếp (scrub): khối tiêu đề + CTA xuất hiện
 *  3. CTA trôi lên biến mất
 *  4. Ảnh bìa xuất hiện từ giữa và phóng to tràn màn hình → hết ghim, sang "Về chúng tôi"
 *  Cuộn ngược lên thì mọi bước chạy lùi lại.
 */
const noop = () => () => {};

export function Hero() {
  // Lớp chữ bay được đưa ra <body> (portal): section bị ghim (position fixed + transform) tạo stacking context
  // riêng, nên nếu để bên trong thì chữ luôn nằm DƯỚI thanh nav khi bay. Chỉ render ở client.
  const client = useSyncExternalStore(noop, () => true, () => false);
  const root = useRef<HTMLElement>(null);
  const slot = useRef<HTMLSpanElement>(null);
  const fly = useRef<HTMLDivElement>(null);
  const cta = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!fly.current) return;
    const r = root.current!, f = fly.current, s = slot.current!, c = cta.current!;
    const navBrand = document.querySelector<HTMLElement>("#nav-brand");
    const navInner = navBrand?.firstElementChild as HTMLElement | null;

    // Đo theo toạ độ trong section (không phụ thuộc trạng thái ghim — khi ghim, section nằm ở đỉnh màn hình)
    const M = { dx: 0, dy: 0, sc: 1 };
    const measure = () => {
      const R = r.getBoundingClientRect(), a = s.getBoundingClientRect();
      const left = a.left - R.left, top = a.top - R.top;
      gsap.set(f, { left, top });
      if (navInner) {
        const b = navInner.getBoundingClientRect();
        M.sc = b.width / a.width;
        M.dx = b.left - left;
        M.dy = b.top - top;
      }
    };
    measure();
    gsap.set(f, { autoAlpha: 1, transformOrigin: "0 0" });

    // ---- 1. Chữ lớn → logo nav: một chuyển động nhanh, bật khi bắt đầu cuộn, đảo ngược khi về đầu trang.
    // Chỉ animate vị trí/cỡ. Phần ẩn/hiện (chữ bay ↔ logo nav ↔ icon mạng nhện) tính thẳng từ thời điểm của timeline
    // ở mỗi khung hình -> không bao giờ kẹt ở trạng thái "ẩn" dù trang đo lại (refresh) giữa chừng.
    const mark = navBrand && navBrand.lastElementChild !== navInner ? (navBrand.lastElementChild as HTMLElement | null) : null;
    const back = gsap.parseEase("back.out(2)");
    const clamp = gsap.utils.clamp(0, 1);
    const swap = () => {
      const t = flyTl.time();
      const k = clamp((t - 0.8) / 0.08); // 0: chữ lớn đang hiện, 1: đã nhường chỗ cho logo nav
      gsap.set(f, { autoAlpha: 1 - k });
      if (navBrand) gsap.set(navBrand, { autoAlpha: k });
      if (mark) { const m = clamp((t - 0.82) / 0.45), e = back(m); gsap.set(mark, { opacity: m, scale: 0.6 + 0.4 * e, rotate: -25 + 25 * e }); }
    };
    const flyTl = gsap.timeline({ paused: true, onUpdate: swap })
      .fromTo(f, { x: 0, y: 0, scale: 1 }, { x: () => M.dx, y: () => M.dy, scale: () => M.sc, duration: 0.85, ease: "expo.inOut" }, 0)
      .fromTo(".hero-eyebrow", { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -24, duration: 0.4, ease: "power2.in" }, 0)
      .to({}, { duration: 0.01 }, 1.26); // kéo dài timeline cho icon mạng nhện kịp hiện
    swap();

    // Bật/tắt theo vị trí cuộn thực tế ở mọi lần cập nhật (không chỉ khi "vượt qua" mốc) -> không bỏ sót lần nào.
    let docked: boolean | null = null;
    const sync = (instant = false) => {
      const want = window.scrollY > 4;
      if (want === docked) return;
      docked = want;
      if (instant || (want && window.scrollY > window.innerHeight)) flyTl.pause().progress(want ? 1 : 0);
      else if (want) flyTl.play();
      else flyTl.reverse();
    };
    sync(true);
    ScrollTrigger.create({ start: 0, end: "max", onUpdate: () => sync() });
    // Sau khi đo lại (đo ở "refresh" chứ không ở "refreshInit": lúc đó section còn ghim với bề rộng cũ):
    // tính lại đích bay, giữ nguyên trạng thái đang có (đang bay dở thì bay tiếp)
    const onRefresh = () => {
      measure();
      const p = flyTl.progress(), rev = flyTl.reversed(), playing = flyTl.isActive();
      flyTl.invalidate().progress(p);
      if (playing) { if (rev) flyTl.reverse(); else flyTl.play(); }
      docked = null; sync(!playing); swap();
    };
    ScrollTrigger.addEventListener("refresh", onRefresh);

    // ---- 2→4. Chuỗi theo cuộn (ghim section)
    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      scrollTrigger: { trigger: r, start: "top top", end: () => "+=" + window.innerHeight * 3, pin: true, scrub: 0.8, invalidateOnRefresh: true, refreshPriority: 1 },
    });
    tl.to({}, { duration: 0.25 }, 0) // nhịp đầu: để chữ bay xong
      // 2 — CTA xuất hiện
      .fromTo(c, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ease: "none" }, 0.25)
      .fromTo(".hero-w", { yPercent: 115 }, { yPercent: 0, stagger: 0.06, duration: 0.6, ease: "power3.out" }, 0.25)
      .fromTo(".hero-fade", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.5, ease: "power3.out" }, 0.55)
      // 3 — CTA biến mất
      .to(".hero-cta-in", { y: -110, autoAlpha: 0, duration: 0.6, ease: "power2.in" }, 1.55)
      // 4 — ảnh xuất hiện từ giữa rồi phóng tràn màn hình
      .fromTo(".hero-frame", { clipPath: "inset(50% 50% 50% 50% round 32px)" }, { clipPath: "inset(30% 34% 30% 34% round 32px)", duration: 0.45, ease: "power3.out" }, 2.05)
      // fromTo với chuỗi cùng định dạng: tránh GSAP đọc giá trị computed (px) rồi nội suy lệch đơn vị
      .fromTo(".hero-frame", { clipPath: "inset(30% 34% 30% 34% round 32px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.05, ease: "power3.inOut", immediateRender: false }, 2.5)
      .fromTo(".hero-zoom", { scale: 1.5 }, { scale: 1, duration: 1.5, ease: "power2.inOut" }, 2.05)
      .fromTo(".hero-shade", { opacity: 1 }, { opacity: 0.3, duration: 1.2 }, 2.3)
      .fromTo(".hero-chips", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power3.out" }, 3.3)
      .to({}, { duration: 0.35 }, 3.7); // giữ ảnh tràn màn hình một nhịp trước khi hết ghim

    // Hero chỉ dựng được sau lần render thứ hai (cần portal) -> ghim của nó được tạo SAU các section bên dưới.
    // Không sắp xếp lại thì mọi mốc cuộn phía dưới bị tính thiếu phần đệm ghim (~3 màn hình) -> hiệu ứng chạy sai chỗ.
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    // ---- Intro khi vừa vào trang (theo thời gian)
    gsap.fromTo(f.querySelectorAll(".br-l"), { yPercent: 115 }, { yPercent: 0, duration: 1.4, stagger: 0.09, ease: "expo.out", delay: 0.15 });
    gsap.fromTo(f.querySelector(".br-s"), { opacity: 0, letterSpacing: "1.2em" }, { opacity: 1, letterSpacing: "0.42em", duration: 1.6, ease: "expo.out", delay: 0.55 });
    gsap.fromTo(".hero-eyebrow > span", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1, delay: 0.3, ease: "power3.out" });
    gsap.fromTo(".hero-hint", { opacity: 0 }, { opacity: 1, duration: 1, delay: 1.6 });
    gsap.utils.toArray<HTMLElement>(".hero-chip").forEach((el, i) => gsap.to(el.firstElementChild, { y: i % 2 ? -8 : 8, duration: 2.4 + i * 0.4, repeat: -1, yoyo: true, ease: "sine.inOut" }));

    return () => {
      ScrollTrigger.removeEventListener("refresh", onRefresh);
    };
  }, { scope: root, dependencies: [client] });

  return (
    <section ref={root} id="top" className="relative h-[100svh] min-h-[560px] overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-0 h-[28rem] w-[28rem] rounded-full bg-rose/60 blur-3xl" style={{ animation: "blob 14s ease-in-out infinite" }} />
        <div className="absolute -right-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-rose-deep/25 blur-3xl" style={{ animation: "blob 18s ease-in-out infinite reverse" }} />
      </div>

      {/* 0 — chữ lớn giữa màn hình (ô giữ chỗ vô hình; chữ thật ở lớp fixed bên dưới) */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pt-10">
        <p className="hero-eyebrow text-center text-[10px] font-semibold uppercase tracking-[.32em] text-plum/70 md:text-[11px]"><span className="inline-block">Studio ảnh · {site.address}</span></p>
        <h1 className={`mt-1 flex justify-center ${BIG}`}>
          <span ref={slot} className="invisible"><Brand /></span>
          <span className="sr-only">Nhện Studio — studio chụp ảnh nàng thơ tại {site.address}</span>
        </h1>
      </div>
      <p className="hero-hint hero-eyebrow pointer-events-none absolute inset-x-0 bottom-8 flex flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[.3em] text-plum/50 opacity-0">
        Cuộn để khám phá
        <span className="block h-10 w-px origin-top bg-plum/40 [animation:scrollhint_1.8s_ease-in-out_infinite]" />
      </p>

      {/* 2 — tiêu đề + CTA (giữa màn hình) */}
      <div ref={cta} className="invisible absolute inset-0 z-10 flex items-center pt-16 opacity-0">
        <div className="hero-cta-in mx-auto grid w-full max-w-6xl gap-6 px-5 md:grid-cols-[1.5fr_1fr] md:items-center md:gap-14">
          <h2 className="text-[clamp(2.3rem,4.8vw,4.3rem)] font-light leading-[1.08] tracking-tight">
            <Split cls="hero-w" text="Mỗi bức ảnh là một" /><br />
            <Split cls="hero-w" text="*câu chuyện nàng thơ.*" />
          </h2>
          <div>
            <p className="hero-fade max-w-md text-balance text-ink/65 md:text-lg">
              Chụp ảnh sinh nhật, beauty, áo dài, ảnh bầu, concept theo mùa — trọn gói makeup, làm tóc, phụ kiện và toàn bộ file gốc.
            </p>
            <div className="hero-fade mt-6 flex flex-wrap items-center gap-3 md:mt-7">
              <Magnetic>
                <a href="#booking" className="group inline-flex items-center gap-2 rounded-2xl bg-plum px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_12px_30px_-8px_rgba(107,39,72,.6)] md:px-7 md:py-4">
                  Đặt lịch ngay <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Magnetic>
              <Magnetic><a href="#concept" className="inline-block rounded-2xl border border-plum/40 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-plum transition hover:bg-white/60 md:px-7 md:py-4">Xem concept</a></Magnetic>
            </div>
          </div>
        </div>
      </div>

      {/* 4 — ảnh bìa: phủ toàn màn hình, lộ ra qua "cửa sổ" clip-path mở dần từ giữa */}
      <div className="hero-frame absolute inset-0 z-20" style={{ clipPath: "inset(50% 50% 50% 50% round 32px)" }}>
        <div className="hero-zoom absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.cover} alt="Bộ ảnh concept Sinh nhật, Beauty, Nàng thơ tại Nhện Studio" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="hero-shade absolute inset-0 bg-gradient-to-b from-blush/40 via-transparent to-plum/30" />
      </div>

      <div className="hero-chips invisible pointer-events-none absolute inset-0 z-30 opacity-0">
        <a href="#offer" className="hero-chip pointer-events-auto absolute left-5 top-24 md:left-12 md:top-28">
          <span className="block rounded-2xl bg-plum px-4 py-2.5 text-xs font-bold text-blush shadow-xl md:px-5 md:py-3 md:text-sm"><span className="inline-flex items-center gap-2"><IconSnowflake className="h-4 w-4 text-rose" /> Ưu đãi Noel</span> <span className="font-serif text-base italic text-rose md:text-lg">899K</span></span>
        </a>
        <div className="hero-chip absolute right-5 top-24 hidden sm:block md:right-12 md:top-28">
          <span className="block rounded-2xl border border-white/80 bg-white/85 px-4 py-2.5 text-xs font-semibold text-plum shadow-xl backdrop-blur md:px-5 md:py-3 md:text-sm">
            <span className="text-[15px] font-extrabold tracking-tight md:text-base">100%</span> khách đề xuất · 88 đánh giá
          </span>
        </div>
        <div className="hero-chip absolute left-12 top-[calc(7rem+3.5rem)] hidden md:block">
          <span className="block rotate-[4deg] rounded-2xl border border-white/80 bg-white/85 px-5 py-3 text-sm font-semibold text-plum shadow-xl backdrop-blur"><span className="inline-flex items-center gap-2"><IconSparkle className="h-3.5 w-3.5 text-rose-deep" /> Makeup + tóc + phụ kiện</span></span>
        </div>
      </div>

      {/* Lớp chữ bay — fixed trong <body>, nằm trên nav trong lúc bay; ẩn đi khi đã vào vị trí logo */}
      {client && createPortal(
        <div ref={fly} aria-hidden className={`pointer-events-none invisible fixed left-0 top-0 z-[60] text-plum opacity-0 ${BIG}`}>
          <Brand split />
        </div>,
        document.body,
      )}
    </section>
  );
}
