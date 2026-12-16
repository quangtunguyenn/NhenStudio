# Prompt thiết kế giao diện — Nhện Studio

## 1. Vai trò
Bạn là Creative Frontend Engineer + Art Director. Dựng landing page một trang cho **Nhện Studio** (studio chụp ảnh, Quế Võ – Bắc Ninh) bằng Next.js (App Router, TypeScript, Tailwind v4). Mục tiêu: khách nữ trẻ thấy "wow" trong 3 giây đầu và **đặt lịch / nhắn tư vấn** trước khi cuộn hết trang.

## 2. Thông tin dự án (từ hồ sơ sale DN0014)
- Doanh nghiệp: Nhện Studio — Studio ảnh, Bắc Ninh. SĐT/Zalo: 0567037037.
- Facebook: facebook.com/nhenbeauty.bn · TikTok: @nhenstudio3 · Google Maps: maps.app.goo.gl/pfrWEYGYdkjbRaGW7
- Mục tiêu website: **Đặt lịch / nhận tư vấn**. Ngôn ngữ: Tiếng Việt.
- Dịch vụ: ảnh sinh nhật · beauty / nàng thơ · concept theo mùa (Noel, Tết, Trung Thu, cúc họa mi) · áo dài · ảnh bầu · concept cá tính.
- Khách mục tiêu: nữ trẻ Quế Võ, giá bình dân, chụp couple.
- USP: gói trọn gói gồm makeup + làm tóc + phụ kiện + toàn bộ file gốc; ưu đãi Noel **899K/concept**; 100% người đánh giá đề xuất (88 lượt); 4,1K người theo dõi; có đặt lịch online; TikTok hoạt động đều.
- Phong cách: hồng pastel, trắng, xám nhạt, nữ tính kiểu "nàng thơ".
- Chức năng bắt buộc: form đặt lịch (concept, ngày giờ, số người); nút nổi Gọi + Zalo + Messenger; thư viện concept chia nhóm; banner ưu đãi theo mùa; bảng giá trọn gói; khu feedback; nhúng TikTok/hậu trường; bản đồ.

## 3. Tham chiếu thị giác (ảnh mẫu RIVOK)
Lấy tinh thần, **không sao chép**: nav dạng viên thuốc nổi; headline lớn trộn sans + **serif nghiêng nhấn màu**; dải thẻ ảnh dọc cong 3D chạy ngang; đoạn văn giới thiệu có ảnh polaroid nghiêng bay hai bên; chữ khổng lồ đổ gradient mờ dần phía trên các ảnh vòm (arch). Chuyển sang bảng màu hồng pastel nữ tính.

## 4. Hệ thiết kế
- Màu: blush `#fdf3f7`, rose `#f2b5cb`, rose-deep `#d9648f`, plum `#6b2748` (chữ nhấn/CTA), ink `#2a1620`, mist `#f1eef0`.
- Font: **Be Vietnam Pro** (sans, hỗ trợ tiếng Việt) + **Playfair Display italic** (nhấn). Heading cỡ `clamp()`, tracking chặt.
- Bo góc lớn, kính mờ (backdrop-blur), hạt nhiễu nhẹ, bóng đổ hồng mềm.

## 5. Cấu trúc & chuyển động (GSAP + ScrollTrigger + Lenis)
| # | Section | Hiệu ứng |
|---|---------|----------|
| 0 | Preloader | Logo hiện từng chữ → màn che trượt lên |
| 1 | Nav | Pill nổi, ẩn khi cuộn xuống/hiện khi cuộn lên, nút CTA magnetic, thanh tiến trình cuộn |
| 2 | Hero | Headline tách từ + mask reveal; blob gradient trôi; **carousel 3D vô hạn** tự chạy, tăng tốc theo vận tốc cuộn, mỗi thẻ xoay Y/Z/scale theo khoảng cách tới tâm |
| 3 | Ưu đãi | Marquee vô hạn "Noel 899K/concept", đảo chiều theo hướng cuộn |
| 4 | Giới thiệu | Từng từ sáng dần theo scrub; polaroid bay parallax + xoay |
| 5 | Concept (arch) | Chữ "CONCEPT" khổng lồ gradient; ảnh vòm trồi lên stagger; hover mở rộng flex |
| 6 | Thư viện | **Pin + cuộn ngang** theo scroll, thanh tiến trình, chip nhóm; mobile: vuốt snap |
| 7 | Bảng giá | Giá đếm số; thẻ nghiêng 3D theo chuột; checklist stagger |
| 8 | Quy trình | Đường nối vẽ dần theo scrub, bước hiện lần lượt |
| 9 | Feedback & Social | Counter 4,1K / 88 / 100%; lưới feedback; thẻ TikTok |
| 10 | Đặt lịch + Bản đồ | Form validate → `POST /api/booking`; iframe Google Maps |
| 11 | Nút nổi | Gọi / Zalo / Messenger, pulse |

## 6. Kỹ thuật & chất lượng
- Smooth scroll Lenis đồng bộ `gsap.ticker` ↔ `ScrollTrigger.update`; `anchors: true`.
- Tất cả animation trong `useGSAP` (tự dọn); `gsap.matchMedia` cho desktop/mobile; tôn trọng `prefers-reduced-motion`.
- Chỉ animate `transform`/`opacity`; ảnh lazy, có `width/height`/aspect-ratio để không nhảy layout.
- Mobile-first, kiểm tra 360px → 1920px. Tương phản chữ ≥ AA, focus-visible rõ, nút ≥ 44px.
- Ảnh thật lấy từ Drive khách cung cấp; trong lúc chờ dùng placeholder gradient — thay bằng cách điền `img` trong `src/data/site.ts`.
- Không bịa số liệu/đánh giá: chỉ dùng dữ kiện ở mục 2. Giá khác 899K ghi "liên hệ báo giá".
- Backend: `app/api/booking/route.ts` → `server/services/booking.service.ts` (hiện log; gắn DB/Zalo/Email sau).

## 7. Tiêu chí nghiệm thu
`npm run build` sạch; Lighthouse Performance ≥ 85 mobile; mọi CTA dẫn tới form hoặc Gọi/Zalo/Messenger; form gửi thành công hiển thị trạng thái cảm ơn.