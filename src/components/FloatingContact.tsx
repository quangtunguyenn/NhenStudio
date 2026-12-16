import { site } from "@/data/site";
import { IconZalo } from "./Icons";

const items = [
  { label: "Gọi ngay", href: `tel:${site.phone}`, bg: "bg-rose-deep", icon: "M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11 11 0 003.5.56 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.2.2 2.4.56 3.5a1 1 0 01-.25 1z" },
  { label: "Messenger", href: site.messenger, bg: "bg-plum", icon: "M12 2C6.5 2 2 6.1 2 11.2c0 2.9 1.4 5.4 3.7 7.1V22l3.4-1.9c.9.2 1.9.4 2.9.4 5.5 0 10-4.1 10-9.3S17.500 2 12 2zm1 12.500l-2.600-2.800-5 2.800 5.500-5.800 2.600 2.800 5-2.800z" },
  { label: "Zalo", href: site.zalo, bg: "", zalo: true },
];

export function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3">
      {items.map((it) => (
        <a key={it.label} href={it.href} target="_blank" rel="noreferrer" aria-label={it.label}
          className={`flex h-12 w-12 items-center justify-center transition-transform hover:scale-110 ${it.zalo ? "pulse-zalo rounded-[13px]" : `pulse rounded-full text-[11px] font-bold text-white shadow-lg ${it.bg}`}`}>
          {it.zalo ? <IconZalo className="h-12 w-12" /> : <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d={it.icon} /></svg>}
        </a>
      ))}
    </div>
  );
}