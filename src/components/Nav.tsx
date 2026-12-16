"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { Magnetic } from "./Magnetic";
import { Brand } from "./Brand";
import { site } from "@/data/site";
import { IconFacebook, IconMessenger, IconPhone, IconTikTok, IconZaloMono, IconZaloSquare } from "./Icons";

const left = [["Về chúng tôi", "#about"], ["Concept", "#concept"], ["Ưu đãi", "#offer"]];
const right = [["Bảng giá", "#pricing"], ["Feedback", "#reviews"], ["Liên hệ", "#booking"]];
const links = [...left, ...right];

// Thanh nav cố định (không ẩn khi cuộn), logo ở giữa.
// Logo #nav-brand ban đầu ẩn: chữ lớn ở Hero sẽ thu nhỏ bay vào đúng vị trí này khi cuộn.
export function Nav() {
  const bar = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const barEl = bar.current;
    // Chỉ làm mờ (không dịch chuyển) để Hero đo đúng vị trí logo trên nav
    const intro = gsap.fromTo(barEl, { opacity: 0 }, { opacity: 1, delay: 0.9, duration: 1.1, ease: "power2.out" });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id === "top" ? "" : "#" + e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    [...links.map(([, h]) => h), "#top"].forEach((h) => { const s = document.querySelector(h); if (s) io.observe(s); });
    return () => { io.disconnect(); intro.kill(); gsap.set(barEl, { clearProps: "all" }); };
  }, []);

  // Menu mobile (ngăn kéo): khoá cuộn trang khi mở, Esc để đóng, đưa focus vào nút đóng
  const closeBtn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    const t = setTimeout(() => closeBtn.current?.focus({ preventScroll: true }), 350);
    return () => { clearTimeout(t); window.removeEventListener("keydown", key); window.__lenis?.start(); document.documentElement.style.overflow = ""; };
  }, [open]);

  // Bấm link trong ngăn kéo: đóng trước, cuộn sau khi trang đã mở khoá (Lenis đang dừng thì không cuộn được)
  const go = (e: React.MouseEvent, h: string) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => (window.__lenis ? window.__lenis.scrollTo(h, { duration: 1.4 }) : document.querySelector(h)?.scrollIntoView({ behavior: "smooth" })), 380);
  };

  const item = ([l, h]: string[]) => (
    <li key={h}>
      <a href={h} className={`relative py-1 transition-colors hover:text-rose-deep after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-rose-deep after:transition-transform after:duration-500 ${active === h ? "after:scale-x-100" : "after:scale-x-0"}`}>{l}</a>
    </li>
  );

  const ease = "ease-[cubic-bezier(.77,0,.175,1)]";
  return (
    <>
    <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-4 md:px-6">
      <nav ref={bar} className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center rounded-[1.75rem] border border-white/80 bg-white/80 px-2 py-2 shadow-[0_10px_40px_-12px_rgba(217,100,143,.35)] backdrop-blur-xl lg:px-3">
        <div className="flex items-center">
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full xl:hidden">
            <span className={`h-px w-5 bg-plum transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`h-px w-5 bg-plum transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`h-px w-5 bg-plum transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>
          <ul className="hidden items-center gap-7 pl-5 text-[11px] font-semibold uppercase tracking-[.16em] text-plum xl:flex">{left.map(item)}</ul>
        </div>

        <a id="nav-brand" href="#top" onClick={() => setOpen(false)} aria-label="Nhện Studio — về đầu trang" className="invisible inline-flex items-center gap-1.5 px-1 text-plum opacity-0 md:gap-2 md:px-4">
          {/* Brand phải là con đầu tiên: Hero đo nó để bay chữ lớn vào đúng chỗ. Logo đứng trước nhờ order. */}
          <Brand className="text-[1.75rem] md:text-[2rem]" />
          <span aria-hidden className="-order-1 block h-6 w-8 shrink-0 bg-current md:h-8 md:w-[2.9rem] [mask:url(/img/fav-photoroom-black.png)_center/contain_no-repeat]" />
        </a>

        <div className="flex items-center justify-end gap-7 xl:gap-9">
          <ul className="hidden items-center gap-7 text-[11px] font-semibold uppercase tracking-[.16em] text-plum xl:flex">{right.map(item)}</ul>
          <Magnetic>
            <a href="#booking" className="block whitespace-nowrap rounded-[1.25rem] bg-plum px-3.5 py-3 text-[11px] font-bold uppercase tracking-[.14em] text-white transition-colors hover:bg-rose-deep md:px-6 md:py-3.5">Đặt lịch</a>
          </Magnetic>
        </div>
      </nav>
    </header>

    {/* Menu mobile: ngăn kéo trượt từ trái, nền mờ phía sau. Luôn nằm trong DOM để cả lúc mở lẫn lúc đóng đều có chuyển động. */}
    <div className={`fixed inset-0 z-[85] xl:hidden ${open ? "" : "pointer-events-none"}`} inert={!open}>
      <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-ink/45 backdrop-blur-[3px] transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`} />
      <aside role="dialog" aria-modal="true" aria-label="Menu"
        className={`absolute inset-y-0 left-0 flex w-[86%] max-w-[22rem] flex-col overflow-y-auto rounded-r-[2rem] bg-blush shadow-[30px_0_80px_-20px_rgba(42,22,32,.45)] transition-transform duration-[700ms] ${ease} ${open ? "translate-x-0" : "-translate-x-[105%]"}`}>
        <div className="flex items-center justify-between px-6 pb-4 pt-6">
          <a href="#top" onClick={(e) => go(e, "#top")} className="inline-flex items-center gap-1.5 text-plum">
            <span aria-hidden className="block h-6 w-8 bg-current [mask:url(/img/fav-photoroom-black.png)_center/contain_no-repeat]" />
            <Brand className="text-[1.6rem]" />
          </a>
          <button ref={closeBtn} onClick={() => setOpen(false)} aria-label="Đóng menu"
            className={`flex h-11 w-11 items-center justify-center rounded-full bg-plum text-white transition-[transform,opacity] duration-500 ${ease} ${open ? "rotate-0 opacity-100 delay-300" : "-rotate-90 opacity-0"}`}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>

        <ul className="mt-4 flex-1 px-6">
          {links.map(([l, h], i) => (
            <li key={h} className="overflow-hidden border-b border-plum/10">
              <a href={h} onClick={(e) => go(e, h)} style={{ transitionDelay: open ? `${180 + i * 55}ms` : "0ms" }}
                className={`group flex items-baseline py-4 transition-[transform,opacity] duration-[650ms] ${ease} ${open ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"}`}>
                <span className={`font-serif text-[1.7rem] font-light leading-none transition-colors group-hover:text-rose-deep ${active === h ? "italic text-rose-deep" : "text-plum"}`}>{l}</span>
              </a>
            </li>
          ))}
        </ul>

        <div style={{ transitionDelay: open ? "520ms" : "0ms" }}
          className={`px-6 pb-8 pt-6 transition-[transform,opacity] duration-[650ms] ${ease} ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
          <a href="#booking" onClick={(e) => go(e, "#booking")} className="block rounded-2xl bg-plum py-3.5 text-center font-serif text-xl font-normal text-white transition-colors hover:bg-rose-deep">Đặt lịch ngay</a>
          <a href={`tel:${site.phone}`} className="mt-3 flex items-center justify-center gap-2.5 rounded-2xl border border-plum/20 py-3 font-serif text-lg italic text-plum transition-colors hover:border-rose-deep hover:text-rose-deep"><IconPhone className="h-4 w-4 text-rose-deep" /> {site.phone}</a>
          <div className="mt-5 flex justify-center gap-2.5 text-plum">
            {([["Facebook", site.facebook, IconFacebook], ["TikTok", site.tiktok, IconTikTok], ["Zalo", site.zalo, IconZaloMono], ["Messenger", site.messenger, IconMessenger]] as const).map(([l, h, I]) => (
              <a key={l} href={h} target="_blank" rel="noreferrer" aria-label={l} className={l === "Zalo" ? "flex h-10 w-10 items-center justify-center text-plum transition hover:-translate-y-0.5 hover:text-rose-deep" : "flex h-10 w-10 items-center justify-center rounded-full border border-plum/15 transition hover:-translate-y-0.5 hover:border-rose-deep hover:text-rose-deep"}>{l === "Zalo" ? <IconZaloSquare className="h-10 w-10" /> : <I className="h-[18px] w-[18px]" />}</a>
            ))}
          </div>
        </div>
      </aside>
    </div>
    </>
  );
}
