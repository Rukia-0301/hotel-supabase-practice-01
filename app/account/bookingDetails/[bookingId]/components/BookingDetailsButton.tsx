'use client';

import { createClient } from "@/lib/supabase/client";
import { useState, useEffect } from "react";

type BookingDetailsButton = {
  params: Promise<{ bookingId: string }>
};

export function BookingDetailsButton({ params }: BookingDetailsButton) {
  const [today, setToday] = useState('');
  const [checkInDate, setCheckInDate] = useState('');

  useEffect(() => {
    const getBookingData = async () => {
      try {
        setToday(new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Tokyo' }));
        const { bookingId } = await params;
        const supabase = createClient();

        const { data: bookingData, error: bookingDataError } = await supabase
          .from('01__bookings')
          .select('*')
          .eq('status', 'confirmed')
          .eq('id', bookingId)
          .single()
          ;
        if (!bookingData) {
          throw new Error('予約情報の取得に失敗しました');
        }
        if (bookingDataError) {
          throw bookingDataError;
        }
        setCheckInDate(bookingData.check_in_date);
      } catch (error) {
        console.error(error);
        return;
      }
    };

    getBookingData();

  }, []);

  const handleCancelBooking = () => {};

  return (
    <>
      {today < checkInDate ?
        <>
          <p className="mt-8 mb-3 text-xs text-center text-gray-500 sm:text-sm">ご予約内容の変更・キャンセルは、以下よりお手続きいただけます。</p>
          <button className="p-[14px] bg-gray-700 text-white">予約内容を変更</button>
          <button className="block w-full text-center mt-4 p-3 text-[#bf4d36] border border-[#bf4d36]">予約をキャンセル</button>
        </> :
        <p className="mt-8 px-5 py-4 text-xs/relaxed text-center text-stone-500 sm:text-sm/relaxed bg-stone-100 sm:py-8">
          この度は当ホテルをお選びいただき、誠にありがとうございます。<br className="hidden sm:block" />当ホテルでのひとときが、お客様の心に残る特別な時間となりますように。
        </p>
      }
    </>
  );
}