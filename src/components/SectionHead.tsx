import { Split } from "./Split";

/**
 * Tiêu đề section kiểu editorial: tiêu đề lớn canh trái (8/12 cột),
 * mô tả ngắn canh đáy bên phải (4/12 cột) — lấp kín bề ngang nội dung thay vì một khối hẹp ở giữa.
 * hCls / fadeCls: class để từng section tự gắn hiệu ứng (chữ trồi lên / mờ dần).
 */
export function SectionHead({ lines, desc, hCls, fadeCls, children, className = "", stack = false }: {
  lines: [string, string]; desc?: string; hCls: string; fadeCls: string; children?: React.ReactNode; className?: string;
  /** Hai dòng so le: dòng dưới thụt sang phải, luôn đúng 2 hàng. */
  stack?: boolean;
}) {
  return (
    <div className={`relative mx-auto max-w-6xl ${className}`}>
      <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-10">
        {stack ? (
          <h2 className={`${hCls} text-[9.6vw] font-light leading-[1.08] tracking-tight justify-self-center md:col-span-12 md:text-[clamp(3rem,6.8vw,6.4rem)]`}>
            <span className="block whitespace-nowrap"><Split mask text={lines[0]} /></span>
            <span className="block whitespace-nowrap pl-[6%] md:pl-[16%]"><Split mask text={lines[1]} /></span>
          </h2>
        ) : desc || children ? (
          <h2 className={`${hCls} text-[clamp(2.5rem,5.8vw,5.2rem)] font-light leading-[1.03] tracking-tight md:col-span-8`}>
            <Split mask text={lines[0]} /><br /><Split mask text={lines[1]} />
          </h2>
        ) : (
          // Không có mô tả: gộp hai dòng thành một tiêu đề lớn trải hết bề ngang.
          <h2 className={`${hCls} text-balance text-[clamp(2.5rem,5.6vw,5.4rem)] font-light leading-[1.02] tracking-tight md:col-span-12`}>
            <Split mask text={`${lines[0]} ${lines[1]}`} />
          </h2>
        )}
        {(desc || children) && (
          <div className={`${fadeCls} md:col-span-4 md:pb-2`}>
            {desc && <p className="text-balance text-ink/65 md:text-[17px] md:leading-relaxed">{desc}</p>}
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
