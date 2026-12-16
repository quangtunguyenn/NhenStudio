"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { img, site } from "@/data/site";
import { Split } from "../Split";
import { Magnetic } from "../Magnetic";
import { IconArrow, IconFacebook, IconTikTok } from "../Icons";

const SLIDE = 3.2;

/** Màn hình điện thoại kiểu TikTok: phát video thật nếu có ID, không thì chạy reel ảnh (Ken Burns). */
function Phone({ photos, caption, video, delay = 0, className = "" }: { photos: number[]; caption: string; video?: string; delay?: number; className?: string }) {
  const r = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (video) return;
    const slides = gsap.utils.toArray<HTMLElement>(".ph-s");
    const bars = gsap.utils.toArray<HTMLElement>(".ph-bar > span");
    gsap.set(slides, { opacity: 0 });
    gsap.set(slides[0], { opacity: 1 });
    const tl = gsap.timeline({ repeat: -1, delay });
    slides.forEach((s, i) => {
      const next = slides[(i + 1) % slides.length];
      const t = i * SLIDE;
      tl.fromTo(s.querySelector("img"), { scale: 1.2, xPercent: i % 2 ? 3 : -3 }, { scale: 1, xPercent: 0, duration: SLIDE + 0.6, ease: "none" }, t)
        .fromTo(bars[i], { scaleX: 0 }, { scaleX: 1, duration: SLIDE, ease: "none" }, t)
        .to(s, { opacity: 0, duration: 0.6 }, t + SLIDE - 0.3)
        .to(next, { opacity: 1, duration: 0.6 }, t + SLIDE - 0.3);
    });
  }, { scope: r });

  return (
    <div ref={r} className={`@container relative aspect-[9/19] overflow-hidden rounded-[2rem] md:rounded-[2.6rem] border-[7px] border-[#1b0d14] bg-black shadow-[0_50px_90px_-30px_rgba(0,0,0,.8)] ${className}`}>
      {video ? (
        <iframe title="Video TikTok Nhện Studio" src={`https://www.tiktok.com/player/v1/${video}?autoplay=1&loop=1&muted=1&controls=0&description=0&music_info=0`} allow="autoplay; encrypted-media" className="absolute inset-0 h-full w-full border-0" />
      ) : (
        <>
          {photos.map((p) => (
            <div key={p} className="ph-s absolute inset-0 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img(p)} alt="" loading="lazy" className="h-full w-full object-cover" />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/70" />
          <div className="ph-bar absolute inset-x-4 top-4 flex gap-1">
            {photos.map((p) => <span key={p} className="block h-[3px] flex-1 origin-left scale-x-0 rounded-full bg-white/90" />)}
          </div>
          <p className="absolute inset-x-0 top-9 text-center text-[11px] @max-[15rem]:hidden font-semibold text-white/70">Đang follow <span className="mx-1 text-white/40">|</span> <span className="text-white">Dành cho bạn</span></p>
          {/* Thanh hành động bên phải (chỉ biểu tượng, không bịa số) */}
          <div className="absolute bottom-24 right-3 flex origin-bottom-right flex-col items-center gap-4 text-white @max-[15rem]:bottom-20 @max-[15rem]:right-1.5 @max-[15rem]:scale-[.6]">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-plum font-serif text-sm italic">N<span className="absolute -bottom-2 flex h-4 w-4 items-center justify-center rounded-full bg-rose-deep text-[10px] not-italic">+</span></span>
            {["M12 21s-7.5-4.6-9.5-9.2C1 8.4 3.4 5 6.8 5c2 0 3.4 1 5.2 3 1.8-2 3.2-3 5.2-3C20.6 5 23 8.4 21.5 11.8 19.5 16.4 12 21 12 21z", "M4 5h16v11H8l-4 4z", "M14 4l7 7-7 7v-4c-5 0-8 1.5-10 5 1-5 4-9 10-10z"].map((d) => (
              <svg key={d} viewBox="0 0 24 24" className="h-7 w-7 drop-shadow" fill="currentColor"><path d={d} /></svg>
            ))}
          </div>
          <div className="absolute inset-x-4 bottom-5 text-white @max-[15rem]:inset-x-3 @max-[15rem]:bottom-3 @max-[15rem]:pr-8">
            <p className="text-sm font-bold @max-[15rem]:text-[11px]">@nhenstudio3</p>
            <p className="mt-1 text-xs text-white/85 @max-[15rem]:line-clamp-2 @max-[15rem]:text-[10px]">{caption}</p>
            <div className="mt-2 flex items-center gap-2 overflow-hidden text-[11px] text-white/75 @max-[15rem]:hidden">
              <span>♫</span>
              <span className="whitespace-nowrap [animation:marquee_9s_linear_infinite]">Âm thanh gốc · Nhện Studio · Âm thanh gốc · Nhện Studio ·</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export function Backstage() {
  const root = useRef<HTMLElement>(null);
  const group = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(".bs-h .w", { yPercent: 115 }, { yPercent: 0, stagger: 0.06, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".bs-h", start: "top 85%" } });
    gsap.fromTo(".bs-fade", { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".bs-h", start: "top 80%" } });
    const phones = gsap.utils.toArray<HTMLElement>(".bs-phone");
    gsap.fromTo(phones, { y: 160, opacity: 0, rotate: (i) => [-18, 0, 18][i] }, { y: 0, opacity: 1, rotate: (i) => [-8, 0, 8][i], duration: 1.4, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: group.current, start: "top 80%" } });
    phones.forEach((p, i) => gsap.to(p.firstElementChild, { yPercent: [-10, 6, -14][i], ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1 } }));
    gsap.to(".bs-glow", { scale: 1.25, opacity: 0.8, duration: 4, repeat: -1, yoyo: true, ease: "sine.inOut" });

    // Nghiêng cả cụm điện thoại theo chuột (desktop)
    const mm = gsap.matchMedia();
    mm.add("(pointer: fine)", () => {
      const rx = gsap.quickTo(group.current, "rotationX", { duration: 0.8, ease: "power3" });
      const ry = gsap.quickTo(group.current, "rotationY", { duration: 0.8, ease: "power3" });
      const move = (e: MouseEvent) => { const b = group.current!.getBoundingClientRect(); ry(((e.clientX - b.left) / b.width - 0.5) * 14); rx(-((e.clientY - b.top) / b.height - 0.5) * 10); };
      const leave = () => { rx(0); ry(0); };
      const el = root.current!;
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);
      return () => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); };
    });
  }, { scope: root });

  const vid = site.tiktokVideos;
  return (
    <section ref={root} id="backstage" className="relative overflow-hidden bg-ink py-16 text-blush md:py-24">
      <div className="bs-glow pointer-events-none absolute right-[10%] top-1/4 h-[30rem] w-[30rem] rounded-full bg-rose-deep/35 opacity-50 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-plum blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 md:grid-cols-[.9fr_1.1fr]">
        <div>
          <h2 className="bs-h text-[clamp(2.3rem,5vw,4.3rem)] font-light leading-[1.05] tracking-tight">
            <Split accent="text-rose" text="Phía sau" /><br /><Split accent="text-rose" text="*mỗi khung hình*" />
          </h2>
          <p className="bs-fade mt-6 max-w-md text-blush/70 md:text-lg">
            Makeup, làm tóc, dựng concept và những khoảnh khắc vui nhộn trong buổi chụp — theo dõi TikTok của Nhện để xem hậu trường và concept mới mỗi mùa.
          </p>
          <div className="bs-fade mt-9 flex flex-wrap gap-3">
            <Magnetic>
              <a href={site.tiktok} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2.5 rounded-2xl bg-blush px-7 py-4 text-xs font-bold uppercase tracking-wider text-ink shadow-[0_18px_40px_-12px_rgba(217,100,143,.6)]">
                <IconTikTok className="h-4 w-4" /> Theo dõi @nhenstudio3 <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <a href={site.facebook} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl border border-blush/25 px-6 py-4 text-xs font-bold uppercase tracking-wider transition hover:bg-white/10">
              <IconFacebook className="h-4 w-4" /> Facebook
            </a>
          </div>
        </div>

        <div ref={group} className="relative mx-auto flex h-[34rem] w-full max-w-lg items-center justify-center md:h-[40rem]" style={{ transformStyle: "preserve-3d", perspective: "1400px" }}>
          <div className="bs-phone absolute left-0 top-16 z-10 w-[38%] md:top-20">
            <Phone photos={[111, 117, 119]} caption="Concept Noel hồng kẹo ngọt ❄" delay={0.8} className="opacity-90" />
          </div>
          <div className="bs-phone absolute right-0 top-10 z-10 w-[38%] md:top-12">
            <Phone photos={[31, 35, 29]} caption="Thiên thần xanh giữa trời sao ✦" delay={1.6} className="opacity-90" />
          </div>
          <div className="bs-phone relative z-20 w-[48%]">
            <Phone photos={[70, 63, 71]} caption="Hậu trường buổi chụp Noel đỏ 🎄" video={vid[0]} />
          </div>
        </div>
      </div>
    </section>
  );
}
