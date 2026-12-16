import type { Metadata } from "next";
import { Be_Vietnam_Pro, Noto_Serif_Display } from "next/font/google";
import "./globals.css";

const sans = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["300", "400", "500", "600", "700"], variable: "--font-sans" });
// Tiêu đề + chữ nhấn: serif tương phản cao, nét mảnh, dấu tiếng Việt chuẩn, số thẳng hàng (variable 100–900).
const serif = Noto_Serif_Display({ subsets: ["latin", "vietnamese"], style: ["normal", "italic"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Nhện Studio — Chụp ảnh nàng thơ, sinh nhật, áo dài, ảnh bầu tại Quế Võ, Bắc Ninh",
  description: "Gói chụp trọn gói gồm makeup, làm tóc, phụ kiện và toàn bộ file gốc. Giá trọn gói 1.199.000đ/concept, ưu đãi Noel 899K/concept. Đặt lịch online.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}