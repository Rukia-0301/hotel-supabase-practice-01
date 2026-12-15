import { createClient } from "@/lib/supabase/server";

type cancelBooking = {
  bookingId: string;
};

export async function cancelBooking(bookingId: cancelBooking) {
  const supabase = await createClient();
}