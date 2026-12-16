"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { img, site } from "@/data/site";
import { Photo } from "../Photo";
import { Split } from "../Split";
import { Magnetic } from "../Magnetic";
import { Count } from "../Count";
import { IconCheck, IconSparkle } from "../Icons";

// Tuyết rơi: giá trị giả ngẫu nhiên cố định theo chỉ số (không dùng Math.random để tránh lệch SSR/client).
const flakes = Array.from({ length: 56 }, (_, i) => {
  const r = (n: number) => Math.abs(Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1;
  const depth = r(7); // 0 = xa (nhỏ, mờ, chậm) .. 1 = gần (to, rõ, nhanh hơn)
  return {
    left: r(1) * 100, size: 2 + depth * 7, dur: 16 - depth * 7 + r(3) * 4, delay: -r(4) * 20,
    dx: (r(5) - 0.5) * 80, sway: 10 + r(8) * 22, swayDur: 3 + r(9) * 3, op: 0.25 + depth * 0.6, blur: depth < 0.35 ? 1.2 : depth > 0.85 ? 0.6 : 0,
  };
});

function scrollToId(id: string, duration: number) {
  if (window.__lenis) window.__lenis.scrollTo(id, { duration });
  else document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}

const perks = ["Makeup chuyên nghiệp", "Làm tóc theo concept", "Phụ kiện & đạo cụ", "Tặng toàn bộ file gốc"];

export function Offer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo(".of-card", { clipPath: "inset(10% 6% 10% 6% round 48px)", scale: 0.92, opacity: 0 }, { clipPath: "inset(0% 0% 0% 0% round 40px)", scale: 1, opacity: 1, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 80%" } });
    gsap.fromTo(".of-w", { yPercent: 115 }, { yPercent: 0, stagger: 0.07, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 70%" } });
    gsap.fromTo(".of-in", { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.09, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 65%" } });
    // Chồng ảnh xòe ra theo cuộn
    // Độ xòe tính theo chỗ còn trống tới mép thẻ (hai bên): cố định 90px làm ảnh tràn/bị cắt ở thẻ hẹp và cả khi cột ảnh lệch tâm
    const reach = () => {
      const st = root.current?.querySelector<HTMLElement>(".of-stack"), card = root.current?.querySelector<HTMLElement>(".of-card"), ph = root.current?.querySelector<HTMLElement>(".of-photo");
      if (!st || !card || !ph) return 60;
      const s = st.getBoundingClientRect(), c = card.getBoundingClientRect(), cx = s.left + s.width / 2;
      const room = Math.min(cx - c.left, c.right - cx) - 14;
      return Math.max(24, Math.min(90, room - ph.offsetWidth * 0.64));
    };
    const spread = [{ rotate: -14, x: () => -reach(), y: 10 }, { rotate: 0, x: 0, y: -14 }, { rotate: 13, x: () => reach(), y: 14 }];
    gsap.utils.toArray<HTMLElement>(".of-photo").forEach((p, i) => {
      // Căn giữa bằng xPercent/yPercent của GSAP (không dùng class translate của Tailwind: nó dùng thuộc tính CSS "translate" riêng,
      // GSAP ghi đè nên ảnh bị lệch nửa bề rộng sang phải)
      // Mobile: neo ảnh sát mép trên khung (top-4), không căn giữa dọc -> ảnh không bị tụt xuống đáy thẻ và bị cắt.
      gsap.set(p, { xPercent: -50, yPercent: window.matchMedia("(min-width: 768px)").matches ? -50 : 0 });
      gsap.fromTo(p, { rotate: 0, x: 0, y: 40 }, { ...spread[i], ease: "none", scrollTrigger: { trigger: root.current, start: "top 85%", end: "center 45%", scrub: 1, invalidateOnRefresh: true } });
      gsap.to(p.firstElementChild, { y: i % 2 ? -10 : 10, duration: 2.6 + i * 0.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
    });
    gsap.to(".of-glow", { xPercent: 30, yPercent: -20, duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to(".of-shine", { xPercent: 420, duration: 2.4, repeat: -1, repeatDelay: 1.6, ease: "power2.inOut" });
  }, { scope: root });

  const goBook = () => {
    window.dispatchEvent(new CustomEvent("select-concept", { detail: "Noel đỏ" }));
    scrollToId("#booking", 1.6);
  };
  const seeNoel = () => {
    window.dispatchEvent(new CustomEvent("filter-concepts", { detail: "tag:Noel" }));
    scrollToId("#concept", 1.4);
  };

  return (
    <section ref={root} id="offer" className="px-3 py-10 md:px-8 md:py-14">
      <div className="of-card relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] text-blush shadow-[0_50px_100px_-40px_rgba(107,39,72,.8)]" style={{ background: "linear-gradient(130deg,#3f0f2a 0%,#7d2148 50%,#b53a64 100%)" }}>
        {/* nền: quầng sáng + tuyết */}
        <div className="of-glow pointer-events-none absolute -right-20 -top-24 h-[28rem] w-[28rem] rounded-full bg-rose-deep/50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-rose/25 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          {flakes.map((f, i) => (
            <span key={i} className="flake absolute" style={{ left: `${f.left.toFixed(2)}%`, opacity: f.op.toFixed(2), ["--dx" as string]: `${f.dx.toFixed(1)}px`, ["--dur" as string]: `${f.dur.toFixed(2)}s`, ["--delay" as string]: `${f.delay.toFixed(2)}s` }}>
              <span className="flake-in block rounded-full" style={{ width: `${f.size.toFixed(1)}px`, height: `${f.size.toFixed(1)}px`, filter: f.blur ? `blur(${f.blur}px)` : undefined, ["--sw" as string]: `${f.sway.toFixed(1)}px`, ["--swd" as string]: `${f.swayDur.toFixed(2)}s`, animationDelay: `${f.delay.toFixed(2)}s` }} />
            </span>
          ))}
        </div>

        <div className="relative grid items-center gap-10 p-7 md:p-14 lg:grid-cols-[1.1fr_.9fr] lg:gap-6 lg:p-16">
          {/* Nội dung */}
          <div>
            <h2 className="text-[clamp(2.3rem,4.6vw,4rem)] font-light leading-[1.05] tracking-tight">
              <Split cls="of-w" text="Noel này," /><br />
              <Split cls="of-w" accent="text-rose" text="hóa *nàng thơ*" /><br />
              <Split cls="of-w" text="trong khung hình" />
            </h2>

            <div className="of-in mt-6 flex items-end gap-3">
              <span className="font-serif text-7xl font-normal italic leading-[.85] md:text-[8.5rem]"><Count to={899} suffix="K" duration={0.15} /></span>
              <span className="pb-2 text-base text-rose md:pb-4 md:text-xl">/ concept<br /><span className="text-xs text-blush/60">trọn gói, không phát sinh</span></span>
            </div>

            <ul className="of-in mt-7 grid max-w-md gap-2.5 sm:grid-cols-2">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-sm">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose text-plum"><IconCheck className="h-3 w-3" /></span>{p}
                </li>
              ))}
            </ul>

            <div className="of-in mt-9 flex flex-wrap items-center gap-3">
              <Magnetic>
                <button onClick={goBook} className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-blush px-8 py-4 text-[13px] font-extrabold uppercase tracking-wider text-plum shadow-[0_18px_40px_-12px_rgba(0,0,0,.6)] transition-transform hover:scale-[1.03]">
                  <span className="of-shine pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/70 blur-sm" />
                  <span className="relative">Giữ lịch Noel 899K</span>
                  <svg viewBox="0 0 24 24" className="relative h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.6"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </button>
              </Magnetic>
              <button onClick={seeNoel} className="rounded-2xl border border-blush/40 px-6 py-4 text-[13px] font-bold uppercase tracking-wider transition hover:bg-white/10">Xem concept Noel</button>
              <a href={site.zalo} target="_blank" rel="noreferrer" className="px-2 py-3 text-sm font-semibold text-rose underline-offset-4 hover:underline">Hoặc nhắn Zalo tư vấn →</a>
            </div>

            <p className="of-in mt-4 text-xs text-blush/60">Đặt lịch sớm để chọn khung giờ đẹp. Nhện xác nhận qua điện thoại trong thời gian sớm nhất.</p>

            <div className="of-in mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-sm">
              <p><span className="font-serif text-2xl font-normal italic text-rose">100%</span> <span className="text-blush/70">người đánh giá đề xuất (88 lượt)</span></p>
              <p><span className="font-serif text-2xl font-normal italic text-rose">4,1K</span> <span className="text-blush/70">người theo dõi</span></p>
            </div>
          </div>

          {/* Chồng ảnh Noel */}
          <div className="of-stack relative mx-auto -mt-4 h-[22rem] w-full max-w-sm sm:h-[25rem] md:mt-0 md:h-[32rem]">
            {[111, 72, 62].map((n, i) => (
              <div key={n} className="of-photo absolute left-1/2 top-4 w-[56%] sm:w-[58%] md:top-1/2" style={{ zIndex: i === 1 ? 3 : 2 - (i ? 1 : 0) }}>
                <div className="rounded-[1.6rem] bg-white p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,.65)]">
                  <Photo i={i} src={img(n)} eager className="aspect-[3/4] w-full rounded-[1.2rem]" />
                </div>
              </div>
            ))}
            <span className="absolute left-0 bottom-6 z-10 md:-left-1 md:bottom-8 -rotate-6 rounded-2xl bg-blush px-4 py-2.5 font-serif text-lg font-normal italic text-plum shadow-lg"><span className="inline-flex items-center gap-2">Tặng file gốc <IconSparkle className="h-3.5 w-3.5 text-rose-deep" /></span></span>
          </div>
        </div>
      </div>
    </section>
  );
}