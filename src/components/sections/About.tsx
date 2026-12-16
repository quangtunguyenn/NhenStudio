"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { img } from "@/data/site";
import { Photo } from "../Photo";
import { Split } from "../Split";
import { Count } from "../Count";
import { Carousel3D } from "../Carousel3D";
import { IconSparkle } from "../Icons";

const values = [
  { t: "Trọn gói", d: "Makeup, làm tóc và phụ kiện đã bao gồm — bạn chỉ cần đến và tỏa sáng.", i: "M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C10.5 4 7 3.5 7 5.8 7 7 9.5 7 12 7zM12 7c1.5-3 5-3.5 5-1.2C17 7 14.5 7 12 7z" },
  { t: "Toàn bộ file gốc", d: "Tặng đầy đủ file gốc sau buổi chụp để bạn lưu giữ trọn vẹn.", i: "M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2zM12 10v6M9.5 13.5L12 16l2.5-2.5" },
  { t: "Concept theo mùa", d: "Noel, Tết, Trung Thu, cúc họa mi… concept đổi mới theo từng mùa.", i: "M12 10a2 2 0 110 4 2 2 0 010-4zM12 10c-2-3-1-6 0-7 1 1 2 4 0 7zM12 14c2 3 1 6 0 7-1-1-2-4 0-7zM10 12c-3 2-6 1-7 0 1-1 4-2 7 0zM14 12c3-2 6-1 7 0-1 1-4 2-7 0z" },
  { t: "Đặt lịch online", d: "Chọn concept, ngày giờ và số người ngay trên website.", i: "M4 6h16v14H4zM4 10h16M9 3v5M15 3v5M9 15l2 2 4-4" },
];

export function About() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const trig = (t: string, s = "top 80%") => ({ trigger: t, start: s });
    gsap.fromTo(".ab-h .w", { yPercent: 115 }, { yPercent: 0, stagger: 0.06, duration: 1.1, ease: "expo.out", scrollTrigger: trig(".ab-h", "top 85%") });
    gsap.fromTo(".ab-fade", { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 1, ease: "power3.out", scrollTrigger: trig(".ab-h") });
    gsap.fromTo(".ab-val", { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.9, ease: "expo.out", scrollTrigger: trig(".ab-vals", "top 85%") });
    gsap.fromTo(".ab-stat", { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.9, ease: "expo.out", scrollTrigger: trig(".ab-stats", "top 90%") });
    // Ảnh collage: mở bằng clip-path rồi trôi parallax với tốc độ khác nhau
    gsap.utils.toArray<HTMLElement>(".ab-p").forEach((p, i) => {
      gsap.fromTo(p, { clipPath: "inset(100% 0% 0% 0% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.4, delay: i * 0.15, ease: "expo.inOut", scrollTrigger: trig(".ab-collage", "top 75%") });
      gsap.fromTo(p, { yPercent: [12, 30, -10][i] }, { yPercent: [-12, -30, 14][i], rotate: [-2, 3, -4][i], ease: "none", scrollTrigger: { trigger: ".ab-collage", start: "top bottom", end: "bottom top", scrub: 1 } });
    });
    gsap.fromTo(".ab-band", { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 1.4, ease: "expo.out", scrollTrigger: trig(".ab-band", "top 90%") });
  }, { scope: root });

  return (
    <section ref={root} id="about" className="relative overflow-hidden pb-6 pt-24 md:pb-10 md:pt-0">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 md:min-h-[100svh] md:grid-cols-2 md:gap-12 md:pb-2 md:pt-28">
        <div>
          <h2 className="ab-h text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.08] tracking-tight">
            <Split text="Nơi bạn được là" /><br /><Split text="*nàng thơ* của chính mình" />
          </h2>
          <p className="ab-fade mt-5 max-w-lg text-ink/70 md:text-[17px]">
            Nhện Studio là studio chụp ảnh tại Quế Võ, Bắc Ninh — chuyên ảnh sinh nhật, beauty / nàng thơ, concept theo mùa, áo dài, ảnh bầu, concept cá tính và chụp couple.
          </p>
          <p className="ab-fade mt-3 max-w-lg text-[15px] text-ink/70">
            Mỗi buổi chụp là một gói trọn vẹn: từ trang điểm, làm tóc, phụ kiện đến toàn bộ file gốc — để bạn thật thoải mái và thật xinh trong từng khung hình.
          </p>

          <div className="ab-vals mt-7 grid gap-3 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
            {values.map((v) => (
              <div key={v.t} className="ab-val group flex gap-3.5 rounded-3xl border border-white/80 bg-white/60 p-4 backdrop-blur transition duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_40px_-20px_rgba(217,100,143,.5)]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blush text-rose-deep transition-colors duration-500 group-hover:bg-plum group-hover:text-blush">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={v.i} /></svg>
                </span>
                <div>
                  <h3 className="font-semibold text-plum">{v.t}</h3>
                  <p className="mt-0.5 text-[13px] leading-snug text-ink/65">{v.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="ab-collage relative mx-auto h-[30rem] w-full max-w-md md:h-[min(36rem,calc(100svh-10rem))]">
          <div className="ab-p absolute left-0 top-6 w-[62%] overflow-hidden rounded-[28px] shadow-[0_40px_80px_-30px_rgba(107,39,72,.5)]">
            <Photo i={0} src={img(6)} label="Nàng thơ hoa trắng" className="aspect-[3/4] w-full" />
          </div>
          <div className="ab-p absolute right-0 top-0 w-[40%] overflow-hidden rounded-[28px] shadow-[0_30px_60px_-25px_rgba(107,39,72,.5)]">
            <Photo i={1} src={img(47)} label="Sinh nhật bánh kem" className="aspect-[3/4] w-full" />
          </div>
          <div className="ab-p absolute bottom-0 right-4 w-[52%] overflow-hidden rounded-[28px] border-[6px] border-blush shadow-[0_40px_80px_-30px_rgba(107,39,72,.6)]">
            <Photo i={2} src={img(111)} label="Noel hồng" className="aspect-[4/5] w-full" />
          </div>
          {/* Huy hiệu chữ xoay tròn */}
          <div className="absolute bottom-10 left-2 z-10 h-28 w-28 md:h-32 md:w-32">
            <svg viewBox="0 0 100 100" className="h-full w-full animate-[spin_16s_linear_infinite] text-plum">
              <defs><path id="ab-circle" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" /></defs>
              <circle cx="50" cy="50" r="49" className="fill-blush" />
              <text fontSize="10.5" fontWeight="700" fill="currentColor"><textPath href="#ab-circle" textLength="236" lengthAdjust="spacing">NHỆN STUDIO • NHỆN STUDIO •</textPath></text>
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-rose-deep"><IconSparkle className="h-7 w-7" /></span>
          </div>
        </div>
      </div>

      <div className="ab-stats mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-y-8 border-y border-plum/10 px-5 py-10 text-center md:grid-cols-4">
        {[
          { v: 100, s: "%", l: "người đánh giá đề xuất" },
          { v: 88, s: "", l: "lượt đánh giá trên Facebook" },
          { v: 4.1, s: "K", l: "người theo dõi", dec: 1 },
          { v: 2, s: "+", l: "năm hoạt động" },
        ].map((x) => (
          <div key={x.l} className="ab-stat">
            <div className="font-serif text-5xl font-normal italic text-plum md:text-6xl"><Count to={x.v} decimals={x.dec ?? 0} suffix={x.s} /></div>
            <p className="mt-2 text-xs uppercase tracking-wider text-ink/55">{x.l}</p>
          </div>
        ))}
      </div>

      <div className="ab-band pt-12 md:pt-14">
        <p className="mb-2 text-center text-[11px] font-semibold uppercase tracking-[.3em] text-plum/70">Khoảnh khắc tại Nhện</p>
        <Carousel3D />
      </div>
    </section>
  );
}
