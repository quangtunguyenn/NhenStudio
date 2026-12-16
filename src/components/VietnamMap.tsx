"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { vnMap } from "@/data/vietnam-map";
import { site } from "@/data/site";
import { Photo } from "./Photo";
import { IconPin } from "./Icons";

const [W, H] = vnMap.viewBox.split(" ").slice(2).map(Number);
const center = (pts: number[][]) => [pts.reduce((s, p) => s + p[0], 0) / pts.length, Math.min(...pts.map((p) => p[1]))];

// Bản đồ Việt Nam (đất liền + Hoàng Sa + Trường Sa) với ghim vị trí Nhện Studio.
export function VietnamMap() {
  const root = useRef<HTMLDivElement>(null);
  const [px, py] = vnMap.pin;
  const [hx, hy] = vnMap.hanoi;
  const hs = center(vnMap.hoangSa);
  const ts = center(vnMap.truongSa);

  useGSAP(() => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 75%" } });
    tl.fromTo(".vm-land", { strokeDashoffset: 1, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut" })
      .to(".vm-land", { fillOpacity: 1, duration: 0.8 }, "-=0.8")
      .fromTo(".vm-isle", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, stagger: 0.02, duration: 0.4, ease: "back.out(3)" }, "-=1")
      .fromTo(".vm-label", { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.1 }, "<")
      .fromTo(".vm-pin", { y: -140, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "bounce.out" }, "-=0.6")
      .fromTo(".vm-card", { opacity: 0, x: -16, scale: 0.9 }, { opacity: 1, x: 0, scale: 1, duration: 0.7, ease: "expo.out" }, "-=0.4");
  }, { scope: root });

  return (
    <div ref={root} className="relative mx-auto w-full max-w-[34rem]" style={{ aspectRatio: `${W} / ${H}` }}>
      <svg viewBox={vnMap.viewBox} className="absolute inset-0 h-full w-full overflow-visible" role="img" aria-label={`Bản đồ Việt Nam — Nhện Studio tại ${site.address}`}>
        <defs>
          <pattern id="vm-dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#f2b5cb" opacity=".16" /></pattern>
          <radialGradient id="vm-glow"><stop offset="0" stopColor="#d9648f" stopOpacity=".55" /><stop offset="1" stopColor="#d9648f" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#vm-dots)" />
        <circle cx={px} cy={py} r="120" fill="url(#vm-glow)" />

        <path className="vm-land" d={vnMap.land} pathLength={1} strokeDasharray="1" fill="rgba(242,181,203,.2)" stroke="#f2b5cb" strokeWidth="1.4" strokeLinejoin="round" />

        {[...vnMap.hoangSa, ...vnMap.truongSa].map(([x, y], i) => (
          <circle key={i} className="vm-isle" cx={x} cy={y} r="3.2" fill="#f2b5cb" />
        ))}
        <text className="vm-label" x={hs[0]} y={hs[1] - 16} textAnchor="middle" fontSize="14" fontWeight="700" fill="#fdf3f7">QĐ. Hoàng Sa</text>
        <text className="vm-label" x={ts[0]} y={ts[1] - 16} textAnchor="middle" fontSize="14" fontWeight="700" fill="#fdf3f7">QĐ. Trường Sa</text>
        <text className="vm-label" x="430" y="410" textAnchor="middle" fontSize="20" fontStyle="italic" fill="#fdf3f7" opacity=".45" fontFamily="var(--font-serif)">Biển Đông</text>

        <circle className="vm-label" cx={hx} cy={hy} r="3" fill="#fdf3f7" />
        <text className="vm-label" x={hx - 8} y={hy + 16} textAnchor="end" fontSize="13" fill="#fdf3f7" opacity=".75">Hà Nội</text>

        {/* Vòng sóng lan */}
        {[0, 0.7, 1.4].map((b) => (
          <circle key={b} cx={px} cy={py} r="6" fill="none" stroke="#f2b5cb" strokeWidth="2">
            <animate attributeName="r" from="6" to="36" dur="2.1s" begin={`${b}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" from=".9" to="0" dur="2.1s" begin={`${b}s`} repeatCount="indefinite" />
          </circle>
        ))}
        {/* translate ở g ngoài; GSAP chỉ tween g trong để không ghi đè vị trí ghim */}
        <g transform={`translate(${px} ${py})`}>
          <g className="vm-pin">
            <path d="M0 0C-8-11-15-18-15-27a15 15 0 1 1 30 0c0 9-7 16-15 27z" fill="#d9648f" stroke="#fdf3f7" strokeWidth="2.5" />
            <circle cy="-27" r="6" fill="#fdf3f7" />
          </g>
        </g>
      </svg>

      {/* Thẻ địa chỉ cạnh ghim */}
      <a href={site.maps} target="_blank" rel="noreferrer"
        className="vm-card group absolute flex max-w-[60%] origin-left max-md:scale-[.82] items-center gap-3 rounded-2xl bg-blush p-2 pr-4 text-plum shadow-[0_20px_40px_-15px_rgba(0,0,0,.6)] transition hover:-translate-y-0.5"
        style={{ left: `calc(${(px / W) * 100}% + 22px)`, top: `calc(${(py / H) * 100}% - 34px)` }}>
        <Photo i={0} src="/img/avatar.webp" className="h-11 w-11 shrink-0 rounded-xl" />
        <span className="leading-tight">
          <span className="block font-serif text-lg font-normal italic">Nhện Studio</span>
          <span className="flex items-center gap-1 text-[11px] font-semibold text-plum/70 group-hover:text-rose-deep">{site.address} ·<IconPin className="h-3.5 w-3.5 shrink-0 text-rose-deep" /> Chỉ đường</span>
        </span>
      </a>
    </div>
  );
}
