'use client';

import { type Booking } from "@/types/booking";
import { type RoomType } from "@/types/roomType";
import { formatDateWithDots } from "@/app/components/formatDateWithDots";
import { formatNumber } from "@/app/components/formaNumber";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, ChevronUp, ChevronRight } from "lucide-react";

type CompletedBookings = {
  bookings: Booking[];
  roomTypes: RoomType[];
};

export function CompletedBookings({ bookings, roomTypes }: CompletedBookings) {
  if (bookings.length === 0) {
    return <p className="mt-4 w-full h-60 flex justify-center items-center text-xs text-stone-500 sm:text-sm">過去のご予約はありません</p>
  }

  const roomList = bookings.map((room) => {
    const roomType = roomTypes.find((item) => {
      return item.id === room.room_type_id;
    });
    if (!roomType) return null;

    const diffDays = (Date.parse(room.check_out_date) - Date.parse(room.check_in_date)) / 86400000;

    return (
      <li key={room.id} className="">
        <Link href={`/account/bookingDetails/${room.id}`} className="grid grid-cols-[1fr_2fr] gap-x-4 rounded-xl p-4 border border-stone-300 bg-white sm:grid-cols-[1fr_3fr_auto]">
          <h3 className="col-span-full flex items-center mb-2 font-medium sm:col-span-1 sm:mb-0">
            {roomType.name}
            <ChevronRight strokeWidth={1.25} className="block ml-auto sm:hidden" />
            <span className="hidden ml-auto px-2 py-1 rounded-lg text-xs text-white bg-[#A58D72] sm:inline-block">{formatNumber(diffDays)}泊{formatNumber(diffDays + 1)}日</span>
          </h3>
          <div className="row-span-2 aspect-[3/2] rounded-lg bg-stone-400 sm:row-start-1 sm:row-span-3"></div>
          <p className="flex col-start-2 self-center">
            ご宿泊期間
            <span className="ml-auto px-2 py-1 rounded-lg text-xs text-white bg-[#A58D72] max-[319px]:hidden sm:hidden">{formatNumber(diffDays)}泊{formatNumber(diffDays + 1)}日</span>
          </p>
          <div className="mt-1 flex flex-col text-xs min-[320px]:flex-row min-[320px]:mt-0 sm:text-sm sm:col-start-2">
            <p>{formatDateWithDots(room.check_in_date)}</p>
            <p><span className="mr-1 sm:mx-2">～</span>{formatDateWithDots(room.check_out_date)}</p>
          </div>
          <ChevronRight className="hidden col-start-3 row-start-1 row-span-3 self-center sm:block" />
        </Link>
      </li>
    )
  });

  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <ul className={`flex flex-col gap-3 ${!isOpen && '[&>li:nth-child(n+5)]:hidden'}`}>
        {roomList}
      </ul>
      {roomList.length > 5 &&
        <button onClick={() => { setIsOpen((prev) => !prev) }} className="mt-4 w-full font-medium text-stone-500 bg-stone-100">
          {isOpen ?
            <p className="flex justify-center p-3">閉じる<ChevronUp /></p> :
            <p onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }) }} className="flex justify-center p-3">すべて表示<ChevronDown /></p>
          }
        </button>
      }
    </>
  );
}