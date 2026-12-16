"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Số chạy khi cuộn tới. group: định dạng nghìn kiểu Việt Nam (1.199.000). */
export function Count({ to, decimals = 0, suffix = "", group = false, duration = 3.2 }: { to: number; decimals?: number; suffix?: string; group?: boolean; duration?: number }) {
  const el = useRef<HTMLSpanElement>(null);
  const fmt = (v: number) => (group ? Math.round(v).toLocaleString("vi-VN") : v.toFixed(decimals).replace(".", ",")) + suffix;
  useGSAP(() => {
    const o = { v: 0 };
    ScrollTrigger.create({
      trigger: el.current, start: "top 85%", once: true,
      onEnter: () => gsap.to(o, { v: to, duration, ease: "power2.out", onUpdate: () => { if (el.current) el.current.textContent = fmt(o.v); } }),
    });
  });
  return <span ref={el}>{fmt(0)}</span>;
}
