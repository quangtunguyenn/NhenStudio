"use client";
import { SectionHead } from "../SectionHead";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { concepts, groups, img, seasonTags, site, type Concept } from "@/data/site";
import { api } from "@/lib/api-client";
import { Photo } from "../Photo";
import { IconArrow, IconMessenger, IconPhone, IconPin, IconZaloMono } from "../Icons";

const field = "h-[3.1rem] w-full min-w-0 rounded-xl border border-plum/15 bg-white px-4 text-[15px] text-ink outline-none transition placeholder:text-ink/35 focus:border-rose-deep focus:ring-4 focus:ring-rose/35 [&:is(textarea)]:h-auto [&:is(textarea)]:py-3";

function IconCheck({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
}

function Label({ text, hint, children }: { text: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="block">
      <span className="mb-2 flex items-baseline gap-2 text-[11px] font-bold uppercase tracking-[.14em] text-plum/80">{text}{hint && <span className="text-[11px] font-medium normal-case tracking-normal text-ink/40">({hint})</span>}</span>
      {children}
    </div>
  );
}

type Opt = { value: string; photo?: string };
const coverOf = (list: Concept[]) => (list[0] ? img(list[0].photos[0]) : undefined);
/** Các loại concept đúng như bộ lọc ở thư viện; "Theo mùa" tách theo từng mùa cụ thể. */
const options: Opt[] = groups.flatMap((g): Opt[] => {
  if (g.id === "mua") {
    return seasonTags.map((s) => {
      const list = concepts.filter((c) => c.tags?.includes(s));
      return { value: `Theo mùa · ${s}`, photo: coverOf(list) };
    });
  }
  const list = concepts.filter((c) => c.group === g.id);
  return [{ value: g.title, photo: coverOf(list) }];
});
/** Từ tên một concept cụ thể (bấm "Đặt concept này") suy ra loại concept trong form. */
const optionFor = (title: string) => {
  const c = concepts.find((x) => x.title === title);
  if (!c) return title;
  if (c.group === "mua" && c.tags?.[0]) return `Theo mùa · ${c.tags[0]}`;
  return groups.find((g) => g.id === c.group)?.title ?? title;
};

function ConceptSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const cur = options.find((o) => o.value === value);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, [open]);
  const row = (o: Opt) => (
    <>
      {o.photo && <Photo src={o.photo} className="h-11 w-11 shrink-0 rounded-lg" />}
      <span className="min-w-0 flex-1 truncate font-serif text-lg italic leading-tight text-plum">{o.value}</span>
    </>
  );
  return (
    <div ref={box} className="relative">
      <button type="button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)}
        className={`flex h-[3.6rem] w-full items-center gap-3 rounded-xl border bg-white px-2.5 text-left outline-none transition focus-visible:ring-4 focus-visible:ring-rose/35 ${open ? "border-rose-deep ring-4 ring-rose/35" : "border-plum/15"}`}>
        {cur ? row(cur) : <span className="flex-1 px-2 text-[15px] text-ink/35">Chọn loại concept bạn muốn chụp</span>}
        <svg viewBox="0 0 20 20" className={`mr-1.5 h-4 w-4 shrink-0 text-plum transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M5 8l5 5 5-5" /></svg>
      </button>
      {open && (
        <div role="listbox" data-lenis-prevent className="absolute inset-x-0 top-[calc(100%+.5rem)] z-30 max-h-80 overflow-y-auto overscroll-contain rounded-2xl border border-plum/10 bg-white p-2 shadow-[0_30px_60px_-20px_rgba(107,39,72,.45)]">
          {options.map((o) => (
            <button key={o.value} type="button" role="option" aria-selected={o.value === value} onClick={() => { onChange(o.value); setOpen(false); }}
              className={`flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left transition ${o.value === value ? "bg-rose/25" : "hover:bg-blush"}`}>
              {row(o)}
              {o.value === value && <IconCheck className="h-4 w-4 shrink-0 text-plum" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Booking() {
  const root = useRef<HTMLElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState("");
  const [concept, setConcept] = useState("");
  const [people, setPeople] = useState(1);
  const dateRef = useRef<HTMLInputElement>(null);
  useEffect(() => { // chỉ cho chọn từ hôm nay (tính ở client để tránh lệch SSR)
    const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    dateRef.current?.setAttribute("min", d.toISOString().slice(0, 10));
  }, [state]);
  useEffect(() => {
    const h = (e: Event) => setConcept(optionFor((e as CustomEvent<string>).detail));
    window.addEventListener("select-concept", h);
    return () => window.removeEventListener("select-concept", h);
  }, []);
  useGSAP(() => {
    gsap.fromTo(".bk-h .w", { yPercent: 110 }, { yPercent: 0, stagger: 0.06, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".bk-h", start: "top 85%" } });
    gsap.fromTo(".bk > *", { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 1, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 70%" } });
  }, { scope: root });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    if (!concept) { setError("Vui lòng chọn concept"); return; }
    setState("loading"); setError("");
    try {
      await api("/booking", { method: "POST", body: JSON.stringify({ ...f, people: Number(f.people) }) });
      setState("done");
    } catch (err) { setError((err as Error).message); setState("idle"); }
  }

  return (
    <section ref={root} id="booking" className="px-4 py-16 md:px-8 md:py-24">
      <SectionHead lines={["Đặt lịch", "*ngay hôm nay*"]} hCls="bk-h" fadeCls="bk-hf" className="mb-10 md:mb-12" />
      <div className="bk mx-auto grid max-w-6xl gap-8 xl:grid-cols-2">
        <div className="rounded-[2rem] bg-white/75 p-6 shadow-[0_30px_60px_-30px_rgba(217,100,143,.5)] backdrop-blur md:p-9">
          {state === "done" ? (
            <div className="flex h-full min-h-[24rem] flex-col items-center justify-center text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-rose/30 text-plum"><IconCheck className="h-7 w-7" /></span>
              <p className="mt-6 font-serif text-4xl font-light text-plum">Cảm ơn <span className="italic text-rose-deep">bạn!</span></p>
              <p className="mt-3 max-w-xs text-ink/70">Nhện đã nhận yêu cầu và sẽ liên hệ qua số điện thoại để xác nhận lịch sớm nhất.</p>
              <button onClick={() => setState("idle")} className="mt-7 text-sm font-semibold text-plum underline underline-offset-4 hover:text-rose-deep">Đặt thêm một lịch khác</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-5">
              <div>
                <h3 className="font-serif text-2xl font-light text-plum md:text-3xl">Thông tin <span className="italic text-rose-deep">đặt lịch</span></h3>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 [&>*]:min-w-0">
                <Label text="Họ và tên"><input name="name" placeholder="Nguyễn Thu Hà" autoComplete="name" className={field} required /></Label>
                <Label text="Số điện thoại / Zalo"><input name="phone" type="tel" inputMode="tel" placeholder="09xx xxx xxx" autoComplete="tel" className={field} required /></Label>
              </div>

              <Label text="Loại concept">
                <ConceptSelect value={concept} onChange={setConcept} />
                <input type="hidden" name="concept" value={concept} />
              </Label>

              <div className="grid gap-5 sm:grid-cols-[1fr_1fr_auto] [&>*]:min-w-0">
                <Label text="Ngày chụp"><input ref={dateRef} name="date" type="date" className={`${field} [color-scheme:light]`} required /></Label>
                <Label text="Giờ chụp"><input name="time" type="time" className={`${field} [color-scheme:light]`} required /></Label>
                <Label text="Số người">
                  <div className="flex h-[3.1rem] items-center justify-between gap-1 rounded-xl border border-plum/15 bg-white px-1.5">
                    <button type="button" aria-label="Giảm" onClick={() => setPeople((p) => Math.max(1, p - 1))} className="flex h-9 w-9 items-center justify-center rounded-lg text-lg text-plum transition hover:bg-rose/25">−</button>
                    <span className="min-w-6 text-center font-serif text-xl text-plum" aria-live="polite">{people}</span>
                    <input type="hidden" name="people" value={people} />
                    <button type="button" aria-label="Tăng" onClick={() => setPeople((p) => Math.min(20, p + 1))} className="flex h-9 w-9 items-center justify-center rounded-lg text-lg text-plum transition hover:bg-rose/25">+</button>
                  </div>
                </Label>
              </div>

              <Label text="Ghi chú"><textarea name="note" rows={3} placeholder="Ý tưởng, trang phục, mong muốn riêng…" className={`${field} resize-none`} /></Label>

              {/* Điều khoản: chỉ mang tính tượng trưng — ô tick chỉ đổi hiển thị, không bắt buộc, không gửi lên server; link không dẫn đi đâu */}
              <div className="space-y-3">
                <label className="group/tick flex cursor-pointer items-center gap-3 text-sm text-ink/75">
                  <input type="checkbox" className="peer sr-only" />
                  <span aria-hidden className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-plum/40 bg-white text-white transition peer-checked:border-plum peer-checked:bg-plum peer-focus-visible:ring-4 peer-focus-visible:ring-rose/35 group-hover/tick:border-rose-deep [&>svg]:scale-0 [&>svg]:transition-transform peer-checked:[&>svg]:scale-100">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                  </span>
                  Tôi đã đọc và đồng ý với điều khoản và chính sách riêng tư
                </label>
                <a href="#" onClick={(e) => e.preventDefault()} className="ml-9 inline-block border-b border-plum/40 pb-0.5 text-sm text-plum/80 transition hover:border-rose-deep hover:text-rose-deep">Điều khoản và chính sách riêng tư</a>
              </div>

              {error && <p role="alert" className="rounded-xl bg-rose/20 px-4 py-3 text-sm text-rose-deep">{error}</p>}
              <button disabled={state === "loading"} className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-plum px-6 py-4 text-xs font-bold uppercase tracking-wider text-white shadow-[0_16px_34px_-12px_rgba(107,39,72,.7)] transition hover:bg-rose-deep disabled:opacity-60">
                {state === "loading" ? "Đang gửi…" : <>Gửi yêu cầu đặt lịch <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" /></>}
              </button>
            </form>
          )}
        </div>
        {/* Liên hệ nhanh */}
        <div className="group relative min-h-[26rem] overflow-hidden rounded-[2rem] text-blush">
          <Photo i={0} src="/img/avatar.webp" label="Nhện Studio" className="absolute inset-0 h-full w-full transition-transform duration-[1.6s] ease-out group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-plum via-plum/70 to-plum/10" />
          <div className="relative flex h-full flex-col justify-end p-7 md:p-9">
            <p className="text-[11px] font-semibold uppercase tracking-[.3em] text-rose">Cần tư vấn nhanh?</p>
            <h3 className="mt-2 font-serif text-3xl font-light leading-tight md:text-4xl">Nhắn Nhện, <span className="font-serif italic text-rose">trả lời ngay</span></h3>
            <p className="mt-3 max-w-sm text-sm text-blush/75">Chưa chọn được concept? Gửi Nhện vài ý tưởng, studio sẽ tư vấn concept, trang phục và khung giờ phù hợp.</p>
            <div className="mt-6 grid grid-cols-2 gap-2.5 text-xs font-bold uppercase tracking-wider">
              <a href={`tel:${site.phone}`} className="flex items-center justify-center gap-2 rounded-2xl bg-blush px-4 py-3.5 text-plum transition hover:bg-white"><IconPhone className="h-4 w-4" /> Gọi ngay</a>
              <a href={site.zalo} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-2xl border border-blush/30 px-4 py-3.5 transition hover:bg-white/10"><IconZaloMono className="h-5 w-5" /> Zalo</a>
              <a href={site.messenger} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-2xl border border-blush/30 px-4 py-3.5 transition hover:bg-white/10"><IconMessenger className="h-4 w-4" /> Messenger</a>
              <a href={site.maps} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-2xl border border-blush/30 px-4 py-3.5 transition hover:bg-white/10"><IconPin className="h-4 w-4" /> Chỉ đường</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}