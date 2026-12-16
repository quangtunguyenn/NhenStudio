"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { concepts, img } from "@/data/site";
import { Photo } from "./Photo";

// Hệ số to/nhỏ: thẻ ở tâm = S0, càng ra mép càng to theo t² (t = vị trí chuẩn hoá, mép màn hình ≈ T_EDGE)
const S0 = 0.5;
const K = 0.85;
const T_EDGE = 0.92;
const scaleAt = (t: number) => S0 + K * t * t;
// Toạ độ màn hình = tích phân của scale → các thẻ luôn khít nhau dù to nhỏ khác nhau
const posAt = (t: number) => S0 * t + (K * t * t * t) / 3;

/**
 * Dải ảnh "lòng cong": ảnh lớn nhất ở hai mép, nhỏ dần khi đi vào tâm rồi lại to dần khi ra mép bên kia,
 * nghiêng hướng vào giữa (hình thang). Chạy vô hạn, tăng tốc theo cuộn; rê chuột vào thì chậm lại.
 */
export function Carousel3D() {
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = stage.current!;
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".hc"));
    let offset = 0, lastY = window.scrollY, speed = 1, target = 1;
    const enter = () => (target = 0.2), leave = () => (target = 1);
    root.addEventListener("pointerenter", enter);
    root.addEventListener("pointerleave", leave);

    // Kéo bằng chuột / vuốt: dịch offset theo con trỏ, thả ra thì còn quán tính rồi trở lại tự chạy
    let dragging = false, lastX = 0, vel = 0, pid = -1;
    const down = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true; lastX = e.clientX; vel = 0; pid = e.pointerId;
      root.setPointerCapture(pid); root.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pid) return;
      const dx = e.clientX - lastX; lastX = e.clientX;
      offset += dx; vel = dx;
    };
    const up = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pid) return;
      dragging = false; root.style.cursor = "grab";
      if (root.hasPointerCapture(pid)) root.releasePointerCapture(pid);
    };
    const noDrag = (e: Event) => e.preventDefault();
    root.addEventListener("pointerdown", down);
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerup", up);
    root.addEventListener("pointercancel", up);
    root.addEventListener("dragstart", noDrag);

    const tick = () => {
      const vw = root.clientWidth;
      const sm = vw < 640;
      const cw = sm ? 150 : vw < 1024 ? 180 : 220; // bề rộng gốc của thẻ
      const step = cw + (sm ? 8 : 16);
      const H = (vw / 2) / posAt(T_EDGE); // để thẻ ở t = T_EDGE chạm mép màn hình
      const total = step * cards.length;

      const dy = window.scrollY - lastY; lastY = window.scrollY;
      speed += (target - speed) * 0.06;
      if (dragging) { vel *= 0.9; } // giữ nguyên offset do tay kéo, tạm dừng tự chạy
      else {
        offset += vel; vel *= 0.94;
        if (Math.abs(vel) < 0.05) vel = 0;
        offset -= 0.55 * speed + dy * 0.4;
      }

      cards.forEach((c, i) => {
        const u = ((((i * step + offset) % total) + total) % total) - total / 2;
        const t = u / H;
        const x = H * posAt(t);
        const s = scaleAt(t);
        const tc = Math.max(-1.2, Math.min(1.2, t));
        c.style.width = cw + "px";
        c.style.transform = `translate3d(${x - cw / 2}px,-50%,0) perspective(900px) rotateY(${-tc * 34}deg) scale(${s})`;
        c.style.visibility = Math.abs(x) - (cw * s) / 2 > vw / 2 + 40 ? "hidden" : "visible";
        c.style.zIndex = String(Math.round(Math.abs(t) * 100));
      });
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      root.removeEventListener("pointerenter", enter);
      root.removeEventListener("pointerleave", leave);
      root.removeEventListener("pointerdown", down);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerup", up);
      root.removeEventListener("pointercancel", up);
      root.removeEventListener("dragstart", noDrag);
    };
  }, []);

  return (
    <div ref={stage} className="relative h-[18rem] cursor-grab touch-pan-y select-none overflow-hidden sm:h-[22rem] lg:h-[27rem]">
      {concepts.slice(0, 14).map((c, i) => (
        <div key={c.title} className="hc absolute left-1/2 top-1/2 will-change-transform">
          <Photo i={i} src={img(c.photos[0])} label={c.title} className="aspect-[3/4.2] w-full rounded-[1.1rem] shadow-[0_24px_50px_-22px_rgba(107,39,72,.5)]" />
        </div>
      ))}
    </div>
  );
}
