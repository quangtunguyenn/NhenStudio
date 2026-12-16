"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { groups, site } from "@/data/site";
import { Brand } from "../Brand";
import { Magnetic } from "../Magnetic";
import { IconArrow, IconFacebook, IconMessenger, IconPhone, IconPin, IconTikTok, IconZaloMono } from "../Icons";

const explore = [["Về chúng tôi", "#about"], ["Thư viện concept", "#concept"], ["Quy trình", "#process"], ["Ưu đãi Noel", "#offer"], ["Bảng giá", "#pricing"], ["Feedback & bản đồ", "#reviews"], ["Hậu trường", "#backstage"], ["Đặt lịch", "#booking"]];
const socials = [
  { l: "Facebook", h: site.facebook, I: IconFacebook },
  { l: "TikTok", h: site.tiktok, I: IconTikTok },
  { l: "Zalo", h: site.zalo, I: IconZaloMono },
  { l: "Messenger", h: site.messenger, I: IconMessenger },
];

function scrollToId(id: string) {
  if (window.__lenis) window.__lenis.scrollTo(id, { duration: 1.4 });
  else document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}

export function Footer() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.fromTo(".ft-cta > *", { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".ft-cta", start: "top 85%" } });
    gsap.fromTo(".ft-col", { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".ft-cols", start: "top 90%" } });
  }, { scope: root });

  const filter = (id: string) => {
    window.dispatchEvent(new CustomEvent("filter-concepts", { detail: id }));
    scrollToId("#concept");
  };

  return (
    <footer ref={root} className="relative overflow-hidden rounded-t-[2.5rem] bg-plum text-blush md:rounded-t-[3.5rem]">
      <div className="pointer-events-none absolute -right-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-rose-deep/40 blur-3xl" />

      {/* Lời kêu gọi */}
      <div className="ft-cta relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 border-b border-white/10 px-6 py-10 md:flex-row md:items-end md:px-8 md:py-12">
        <h2 className="max-w-2xl text-[clamp(1.9rem,3.6vw,3rem)] font-light leading-[1.08] tracking-tight">
          Sẵn sàng trở thành <span className="font-serif italic text-rose">nàng thơ</span> trong khung hình?
        </h2>
        <div className="flex flex-wrap gap-3">
          <Magnetic>
            <button onClick={() => scrollToId("#booking")} className="group inline-flex items-center gap-2 rounded-2xl bg-blush px-7 py-4 text-xs font-bold uppercase tracking-wider text-plum shadow-[0_18px_40px_-12px_rgba(0,0,0,.5)]">
              Đặt lịch ngay <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </Magnetic>
          <a href={`tel:${site.phone}`} className="inline-flex items-center gap-2 rounded-2xl border border-blush/30 px-6 py-4 text-xs font-bold uppercase tracking-wider transition hover:bg-white/10">
            <IconPhone className="h-4 w-4" /> {site.phone}
          </a>
        </div>
      </div>

      {/* Các cột thông tin */}
      <div className="ft-cols relative mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 px-6 py-9 md:px-8 lg:grid-cols-12">
        <div className="ft-col col-span-2 sm:col-span-1 lg:col-span-4">
          <a href="#top" aria-label="Nhện Studio — về đầu trang"><Brand className="text-[2.6rem]" /></a>
          <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-blush/65">
            Studio chụp ảnh tại {site.address}. Sinh nhật, beauty / nàng thơ, concept theo mùa, áo dài, ảnh bầu, cá tính & couple — trọn gói makeup, làm tóc, phụ kiện và toàn bộ file gốc.
          </p>
          <div className="mt-5 flex gap-2.5">
            {socials.map(({ l, h, I }) => (
              <a key={l} href={h} target="_blank" rel="noreferrer" aria-label={l} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition duration-300 hover:-translate-y-1 hover:border-rose hover:bg-rose hover:text-plum">
                <I className={l === "Zalo" ? "h-[22px] w-[22px]" : "h-[18px] w-[18px]"} />
              </a>
            ))}
          </div>
        </div>

        <nav className="ft-col lg:col-span-2" aria-label="Khám phá">
          <h3 className="text-[11px] font-bold uppercase tracking-[.25em] text-rose">Khám phá</h3>
          <ul className="mt-4 space-y-2 text-[13px]">
            {explore.map(([l, h]) => (
              <li key={h}><a href={h} className="text-blush/75 transition hover:pl-1 hover:text-white">{l}</a></li>
            ))}
          </ul>
        </nav>

        <div className="ft-col lg:col-span-3">
          <h3 className="text-[11px] font-bold uppercase tracking-[.25em] text-rose">Concept</h3>
          <ul className="mt-4 space-y-2 text-[13px]">
            {groups.map((g) => (
              <li key={g.id}><button onClick={() => filter(g.id)} className="text-blush/75 transition hover:pl-1 hover:text-white">{g.title}</button></li>
            ))}
          </ul>
        </div>

        <div className="ft-col col-span-2 sm:col-span-1 lg:col-span-3">
          <h3 className="text-[11px] font-bold uppercase tracking-[.25em] text-rose">Liên hệ</h3>
          <ul className="mt-4 space-y-3 text-[13px]">
            <li><a href={site.maps} target="_blank" rel="noreferrer" className="flex gap-3 text-blush/80 transition hover:text-white"><IconPin className="mt-0.5 h-4 w-4 shrink-0 text-rose" /><span>{site.address}</span></a></li>
            <li><a href={`tel:${site.phone}`} className="flex gap-3 text-blush/80 transition hover:text-white"><IconPhone className="h-4 w-4 shrink-0 text-rose" />{site.phone}</a></li>
            <li><a href={site.messenger} target="_blank" rel="noreferrer" className="flex gap-3 text-blush/80 transition hover:text-white"><IconMessenger className="h-4 w-4 shrink-0 text-rose" />Messenger</a></li>
            <li><a href={site.tiktok} target="_blank" rel="noreferrer" className="flex gap-3 text-blush/80 transition hover:text-white"><IconTikTok className="h-4 w-4 shrink-0 text-rose" />@nhenstudio3</a></li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-4 text-xs text-blush/55 sm:flex-row md:px-8">
          <p>© 2026 Nhện Studio · {site.address}. Bảo lưu mọi quyền.</p>
          <button onClick={() => scrollToId("#top")} className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 font-semibold text-blush/80 transition hover:border-rose hover:text-white">
            Lên đầu trang <span className="transition-transform group-hover:-translate-y-0.5">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
