'use client';

import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";
import { type Booking } from "@/types/booking";
import { createPortal } from "react-dom";

type BookingDetailsButton = {
  params: Promise<{ bookingId: string }>
};

export function BookingDetailsButton({ params }: BookingDetailsButton) {

  const [bookingId, setBookingId] = useState('');
  const [bookingData, setBookingData] = useState<Booking | null>(null);
  const [isCanceleModalOpen, setIsCanceleModalOpen] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    const getBookingId = async () => {
      try {
        const { bookingId: id } = await params;
        setBookingId(id);

        const { data, error } = await supabase
          .from('01__bookings')
          .select('*')
          .eq('id', id)
          .single()
          ;
        if (error) {
          throw error;
        }
        if (!data) {
          throw new Error('予約情報の取得に失敗しました');
        }
        setBookingData(data)
      } catch (error) {
        console.error(error);
      }
    };

    getBookingId();
  }, []);

  if (!bookingData) return;

  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Tokyo' });
  const checkInDate = bookingData.check_in_date;

  const handleCancelBooking = async () => {
    try {
      const { error: canceleError } = await supabase
        .from('01__bookings')
        .update({ status: 'canceled' })
        .eq('id', bookingId)
        ;
      if (canceleError) {
        throw canceleError;
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      {bookingData.status === 'canceled' ?
        <p className="mt-8 px-5 py-4 text-xs/relaxed text-center text-stone-500 sm:text-sm/relaxed bg-red-50 sm:py-8">
          こちらのご予約はキャンセルされました。<br className="hidden sm:block" />またの機会に、お客様をお迎えできますことを心より楽しみにしております。
        </p> : today < checkInDate ?
          <>
            <p className="mt-8 mb-3 text-xs text-center text-stone-500 sm:text-sm">ご予約内容の変更・キャンセルは、以下よりお手続きいただけます。</p>
            <button className="px-[14px] py-[14px] bg-neutral-800 text-white">予約内容を変更</button>
            <button className="block w-full text-center mt-4 p-3 text-[#bf4d36] border border-[#bf4d36]">予約をキャンセル</button>
          </> :
          <p className="mt-8 px-5 py-4 text-xs/relaxed text-center text-stone-500 sm:text-sm/relaxed bg-stone-100 sm:py-8">
            この度は当ホテルをお選びいただき、誠にありがとうございます。<br className="hidden sm:block" />当ホテルでのひとときが、お客様の心に残る特別な時間となりますように。
          </p>
      }
    </>
  );
}