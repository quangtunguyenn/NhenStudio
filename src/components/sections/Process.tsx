"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { img } from "@/data/site";
import { Photo } from "../Photo";
import { SectionHead } from "../SectionHead";

const steps = [
  { n: "01", t: "Chọn concept", d: "Xem thư viện concept, chọn phong cách bạn thích — hoặc nhắn Nhện để được tư vấn concept hợp với bạn.", p: "/img/chon-concept.webp" },
  { n: "02", t: "Đặt lịch", d: "Chọn ngày giờ và số người qua form trên web, hoặc nhắn Zalo / Messenger để giữ lịch.", p: "/img/dat-lich.webp" },
  { n: "03", t: "Makeup & chụp", d: "Trang điểm, làm tóc, phụ kiện đã có sẵn trong gói — bạn chỉ cần thả lỏng và tỏa sáng.", p: "/img/makeup-chup.webp" },
  { n: "04", t: "Nhận ảnh", d: "Nhận ảnh chỉnh sửa cùng toàn bộ file gốc để lưu giữ trọn vẹn khoảnh khắc.", p: "/img/nhan-anh.webp" },
];

export function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo(".pc-h .w", { yPercent: 115 }, { yPercent: 0, stagger: 0.06, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".pc-h", start: "top 85%" } });
    gsap.fromTo(".pr-line", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".pr-list", start: "top 55%", end: "bottom 55%", scrub: true } });
    gsap.fromTo(".pr-stage", { clipPath: "inset(15% 10% 15% 10% round 48px)", opacity: 0 }, { clipPath: "inset(0% 0% 0% 0% round 40px)", opacity: 1, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".pr-list", start: "top 75%" } });

    const stepsEl = gsap.utils.toArray<HTMLElement>(".pr-step");
    const imgs = gsap.utils.toArray<HTMLElement>(".pr-img");
    const num = root.current!.querySelector<HTMLElement>(".pr-num");
    const cap = root.current!.querySelector<HTMLElement>(".pr-cap");
    let cur = -1;
    gsap.set(imgs, { clipPath: "inset(100% 0% 0% 0%)" });

    const show = (i: number) => {
      if (i === cur) return;
      const down = i > cur;
      imgs.forEach((im, k) => {
        if (k === i) {
          gsap.set(im, { zIndex: 3 });
          gsap.fromTo(im, { clipPath: down ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.inOut", overwrite: true });
          gsap.fromTo(im.firstElementChild, { scale: 1.3 }, { scale: 1, duration: 1.6, ease: "expo.out", overwrite: true });
        } else gsap.set(im, { zIndex: k === cur ? 2 : 1 });
      });
      stepsEl.forEach((s, k) => s.classList.toggle("is-on", k === i));
      if (num && cap) {
        gsap.fromTo(num, { yPercent: down ? 100 : -100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: "expo.out", overwrite: true, onStart: () => { num.textContent = steps[i].n; cap.textContent = steps[i].t; } });
      }
      cur = i;
    };

    stepsEl.forEach((s, i) => {
      gsap.fromTo(s, { opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: s, start: "top 85%" } });
      gsap.fromTo(s.querySelector(".pr-n"), { scale: 0 }, { scale: 1, duration: 0.8, ease: "back.out(2)", scrollTrigger: { trigger: s, start: "top 85%" } });
    });
    // Bước đang xem = bước có tâm gần đường 60% màn hình nhất, đo trực tiếp mỗi lần cuộn.
    // (Trước đây mỗi bước có trigger riêng với onToggle: cuộn nhanh / nhảy bằng link / trang đổi chiều cao
    // có thể bỏ sót lần bật -> ảnh bên phải kẹt ở bước khác với bước đang sáng.)
    const pick = () => {
      const line = innerHeight * 0.6;
      let best = 0, bd = Infinity;
      stepsEl.forEach((s, k) => { const r = s.getBoundingClientRect(); const d = line < r.top ? r.top - line : line > r.bottom ? line - r.bottom : 0; if (d < bd) { bd = d; best = k; } });
      show(best);
    };
    ScrollTrigger.create({ trigger: ".pr-list", start: "top bottom", end: "bottom top", onUpdate: pick, onRefresh: pick, onToggle: pick });
    pick();
  }, { scope: root });

  return (
    <section ref={root} id="process" className="relative overflow-x-clip px-5 pb-16 pt-10 md:pb-20 md:pt-12">
      <SectionHead stack lines={["Chỉ *4 bước*", "để có bộ ảnh như ý"]} hCls="pc-h" fadeCls="pc-fade" />

      <div className="mx-auto mt-12 grid max-w-6xl gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
        <div className="pr-list relative pl-16 md:pl-24">
          <div className="absolute bottom-0 left-6 top-0 w-px bg-rose/50 md:left-9"><div className="pr-line h-full origin-top bg-plum" /></div>
          {steps.map((s) => (
            <div key={s.n} className="pr-step group relative pb-16 transition-opacity duration-500 last:pb-0 md:flex md:min-h-[52vh] md:flex-col md:justify-center md:pb-0">
              <span className="pr-n absolute -left-16 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-plum font-serif text-lg italic text-blush ring-8 ring-blush transition-transform duration-500 md:-left-24 md:top-1/2 md:h-[4.5rem] md:w-[4.5rem] md:-translate-y-1/2 md:text-2xl md:group-[.is-on]:scale-110">{s.n}</span>
              <div className="transition-opacity duration-500 md:opacity-35 md:group-[.is-on]:opacity-100">
                <h3 className="font-serif text-2xl font-normal md:text-4xl">{s.t}</h3>
                <p className="mt-3 max-w-md text-ink/70 md:text-lg">{s.d}</p>
              </div>
              <Photo i={0} src={img(s.p)} label={s.t} className="mt-5 aspect-[5/4] w-full rounded-3xl md:hidden [&_img]:object-[50%_22%]" />
            </div>
          ))}
        </div>

        <div className="hidden md:block">
          <div className="pr-stage sticky top-28 h-[min(36rem,70vh)] overflow-hidden rounded-[2.5rem] bg-mist shadow-[0_50px_100px_-40px_rgba(107,39,72,.55)]">
            {steps.map((s, i) => (
              <div key={s.n} className="pr-img absolute inset-0 overflow-hidden">
                <div className="h-full w-full"><Photo i={i} src={img(s.p)} label={s.t} className="h-full w-full" /></div>
              </div>
            ))}
            <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-plum/80 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-8 text-blush">
              <span className="overflow-hidden font-serif text-7xl font-normal italic leading-none"><span className="pr-num inline-block">01</span></span>
              <span className="pr-cap rounded-full bg-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider backdrop-blur">Chọn concept</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
