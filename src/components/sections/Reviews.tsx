"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { img, reviews, site } from "@/data/site";
import { Photo } from "../Photo";
import { SectionHead } from "../SectionHead";
import { Count } from "../Count";
import { VietnamMap } from "../VietnamMap";
import { IconArrow, IconFacebook, IconPhone, IconPin } from "../Icons";

// Ảnh khách thật tại studio, chia 3 cột chạy dọc ngược chiều nhau.
const wall = [
  [2, 46, 83, 100, 31, 119],
  [65, 9, 58, 125, 74, 40],
  [113, 18, 90, 52, 27, 86],
];
const R = 54, C = 2 * Math.PI * R;

export function Reviews() {
  const root = useRef<HTMLElement>(null);
  const [q, setQ] = useState(0);

  useGSAP(() => {
    gsap.fromTo(".rv-h .w", { yPercent: 115 }, { yPercent: 0, stagger: 0.06, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".rv-h", start: "top 85%" } });
    gsap.fromTo(".rv-in", { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".rv-grid", start: "top 80%" } });
    gsap.fromTo(".rv-ring", { strokeDashoffset: C }, { strokeDashoffset: 0, duration: 2.2, ease: "power3.inOut", scrollTrigger: { trigger: ".rv-grid", start: "top 75%" } });
    gsap.fromTo(".rv-wall", { clipPath: "inset(12% 8% 12% 8% round 40px)", opacity: 0 }, { clipPath: "inset(0% 0% 0% 0% round 32px)", opacity: 1, duration: 1.5, ease: "expo.out", scrollTrigger: { trigger: ".rv-grid", start: "top 75%" } });
    gsap.fromTo(".rv-map", { y: 100, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".rv-map", start: "top 88%" } });
  }, { scope: root });

  // Tự chuyển đánh giá (chỉ khi có đánh giá thật)
  useEffect(() => {
    if (reviews.length < 2) return;
    const t = setInterval(() => setQ((v) => (v + 1) % reviews.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section ref={root} id="reviews" className="relative overflow-hidden px-4 py-16 md:px-8 md:py-24">
      <div className="pointer-events-none absolute -right-40 top-40 h-[30rem] w-[30rem] rounded-full bg-rose/40 blur-3xl" />

      <SectionHead stack lines={["Được yêu thương tại", "*Bắc Ninh*"]} hCls="rv-h" fadeCls="rv-fade" />

      <div className="rv-grid relative mx-auto mt-10 grid max-w-6xl gap-5 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-5">
          {/* Điểm đánh giá */}
          <div className="rv-in rounded-[2rem] border border-white/80 bg-white/70 p-7 shadow-[0_30px_60px_-35px_rgba(107,39,72,.45)] backdrop-blur md:p-8">
            <div className="flex items-center gap-6">
              <div className="relative h-32 w-32 shrink-0">
                <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90">
                  <circle cx="64" cy="64" r={R} fill="none" stroke="#f2b5cb" strokeOpacity=".35" strokeWidth="10" />
                  <circle className="rv-ring" cx="64" cy="64" r={R} fill="none" stroke="url(#rv-g)" strokeWidth="10" strokeLinecap="round" strokeDasharray={C} />
                  <defs><linearGradient id="rv-g" x1="0" x2="1"><stop offset="0" stopColor="#d9648f" /><stop offset="1" stopColor="#6b2748" /></linearGradient></defs>
                </svg>
                <span className="absolute inset-0 flex items-center justify-center font-serif text-4xl font-normal italic text-plum"><Count to={100} suffix="%" /></span>
              </div>
              <div>
                <p className="text-lg font-semibold text-plum">Khách hàng đề xuất</p>
                <p className="mt-1 text-sm text-ink/60">Dựa trên <b className="text-plum">88 lượt đánh giá</b> trên trang Facebook của Nhện Studio.</p>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-plum/10 pt-5">
              <div className="flex -space-x-3">
                {[82, 47, 6, 111, 98].map((n, i) => (
                  <Photo key={n} i={i} src={img(n)} className="h-10 w-10 rounded-full ring-[3px] ring-white" />
                ))}
              </div>
              <p className="text-right text-sm text-ink/60"><span className="font-serif text-2xl font-normal italic text-plum">4,1K</span><br />người theo dõi</p>
            </div>
          </div>

          {/* Lời khách: hiển thị đánh giá thật nếu có, không thì dẫn tới Facebook */}
          <div className="rv-in relative flex-1 overflow-hidden rounded-[2rem] bg-plum p-7 text-blush md:p-8">
            <span className="pointer-events-none absolute -right-2 -top-10 font-serif text-[10rem] leading-none text-rose/15">”</span>
            {reviews.length ? (
              <figure key={q} className="relative [animation:vwfade_.8s_ease_both]">
                <blockquote className="font-serif text-2xl italic leading-snug md:text-[1.7rem]">“{reviews[q].text}”</blockquote>
                <figcaption className="mt-5 text-sm text-rose">{reviews[q].name}{reviews[q].concept ? ` · ${reviews[q].concept}` : ""}</figcaption>
                {reviews.length > 1 && (
                  <div className="mt-5 flex gap-1.5">
                    {reviews.map((r, i) => <button key={r.name + i} onClick={() => setQ(i)} aria-label={`Đánh giá ${i + 1}`} className={`h-1.5 rounded-full transition-all ${i === q ? "w-8 bg-rose" : "w-3 bg-white/30"}`} />)}
                  </div>
                )}
              </figure>
            ) : (
              <div className="relative">
                <p className="font-serif text-2xl italic leading-snug md:text-[1.7rem]">Mỗi lời nhắn của khách là động lực để Nhện chăm chút từng khung hình.</p>
                <p className="mt-3 text-sm text-blush/70">Đọc cảm nhận thật của khách hàng ngay trên trang Facebook của studio.</p>
              </div>
            )}
            <a href={site.fbReviews} target="_blank" rel="noreferrer" className="group relative mt-7 inline-flex items-center gap-2 rounded-2xl bg-blush px-5 py-3 text-xs font-bold uppercase tracking-wider text-plum transition hover:bg-white">
              <IconFacebook className="h-4 w-4" /> Xem 88 đánh giá <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Tường ảnh khách chạy dọc */}
        <div className="rv-wall relative h-[30rem] overflow-hidden rounded-[2rem] md:h-[36rem] lg:col-span-7 lg:h-auto lg:min-h-[34rem]" style={{ maskImage: "linear-gradient(to bottom,transparent,#000 10%,#000 90%,transparent)" }}>
          {/* absolute: nội dung cột chạy dọc không được tính vào chiều cao hàng */}
          <div className="absolute inset-0 grid grid-cols-3 gap-3">
            {wall.map((col, ci) => (
              <div key={ci} className="overflow-hidden">
                <div className="vmarq flex flex-col gap-3" style={{ ["--d" as string]: `${34 + ci * 6}s`, ["--dir" as string]: ci === 1 ? "reverse" : "normal" }}>
                  {[...col, ...col].map((n, k) => (
                    <Photo key={k} i={k} src={img(n)} className="aspect-[3/4] w-full shrink-0 rounded-2xl" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bản đồ */}
      <div className="rv-map relative mx-auto mt-5 grid max-w-6xl items-center gap-4 overflow-hidden rounded-[2.5rem] text-blush md:grid-cols-[.85fr_1.15fr]" style={{ background: "linear-gradient(140deg,#3f0f2a,#6b2748 55%,#8f2f5a)" }}>
        <div className="relative p-8 md:p-12">
          <p className="text-[11px] font-semibold uppercase tracking-[.3em] text-rose">Ghé thăm Nhện</p>
          <h3 className="mt-3 font-serif text-4xl font-light leading-tight md:text-5xl">Quế Võ, <span className="font-serif italic text-rose">Bắc Ninh</span></h3>
          <p className="mt-4 max-w-sm text-blush/70">Mở Google Maps để được chỉ đường tới studio, hoặc gọi / nhắn Zalo để Nhện hướng dẫn và giữ lịch cho bạn.</p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <a href={site.maps} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 rounded-2xl bg-blush px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-plum transition hover:bg-white">
              <IconPin className="h-4 w-4" /> Chỉ đường
            </a>
            <a href={`tel:${site.phone}`} className="inline-flex items-center gap-2 rounded-2xl border border-blush/30 px-4 py-3.5 text-xs font-bold uppercase tracking-wider transition hover:bg-white/10"><IconPhone className="h-4 w-4" /> {site.phone}</a>
          </div>
        </div>
        <div className="relative px-6 pb-10 md:py-10 md:pr-12">
          <VietnamMap />
        </div>
      </div>
    </section>
  );
}
