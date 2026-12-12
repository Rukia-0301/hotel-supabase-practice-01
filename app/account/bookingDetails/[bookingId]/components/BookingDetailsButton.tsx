'use client';

import { createClient } from "@/lib/supabase/client";

type BookingDetailsButton = {
  params: Promise<{ bookingId: string }>
};

export async function BookingDetailsButton({ params }: BookingDetailsButton) {
  const { bookingId } = await params;
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Tokyo' });
  const supabase = createClient();

  return (
    <>
      { }
      <button className="p-3 mt-8 bg-gray-700 text-white">予約内容を変更</button>
      <button className="block w-full text-center mt-4 p-3 text-[#bf4d36] border border-[#bf4d36]">予約をキャンセル</button>
    </>
  );
}