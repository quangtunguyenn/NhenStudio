export type BookingInput = {
  name: string; phone: string; concept: string; date: string; time: string; people: number; note?: string;
};

export function validateBooking(b: Partial<BookingInput>): string | null {
  if (!b.name?.trim()) return "Vui lòng nhập họ tên";
  if (!/^(0|\+84)\d{9,10}$/.test((b.phone ?? "").replace(/\s/g, ""))) return "Số điện thoại không hợp lệ";
  if (!b.concept) return "Vui lòng chọn concept";
  if (!b.date || !b.time) return "Vui lòng chọn ngày giờ";
  if (!b.people || b.people < 1 || b.people > 20) return "Số người từ 1 đến 20";
  return null;
}

export async function createBooking(b: BookingInput) {
  // TODO: lưu DB / gửi Zalo, email cho studio. Hiện chỉ ghi log server.
  console.log("[booking]", b);
  return { id: crypto.randomUUID() };
}