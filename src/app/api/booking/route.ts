import { fail, ok } from "@/server/http";
import { createBooking, validateBooking, type BookingInput } from "@/server/services/booking.service";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Partial<BookingInput> | null;
  if (!body) return fail("bad_request", "Dữ liệu không hợp lệ");
  const err = validateBooking(body);
  if (err) return fail("validation", err, 422);
  return ok(await createBooking(body as BookingInput), 201);
}