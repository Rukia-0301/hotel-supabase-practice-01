'use client';

import { formatDate } from "@/app/components/formatDate";
import { type Booking } from "@/types/booking";
import { type RoomType } from "@/types/roomType";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

type CanceledBookings = {
  bookings: Booking[];
  roomTypes: RoomType[];
};

export function CanceledBookings({ bookings, roomTypes }: CanceledBookings) {
  if (bookings.length === 0) {
    return <p className="mt-4 w-full h-60 flex justify-center items-center text-xs text-stone-500 sm:text-sm">キャンセルしたご予約はありません</p>
  }

  const roomList = bookings.map((room) => {
    const roomType = roomTypes.find((item) => {
      return item.id === room.room_type_id;
    });
    if (!roomType) return null;

    return (
      <li key={room.id} className="rounded-lg border border-stone-300">
        <Link href={`/account/bookingDetails/${room.id}`} className="flex flex-col gap-3 p-2 sm:flex-row">
          <div className="flex-1 flex gap-3">
            <div className="flex-1 bg-stone-400"></div>
            <div className="flex-[2] p-1 sm:flex-[3]">
              <h3 className="font-medium">{roomType.name}</h3>
              <div className="mt-1 flex flex-col text-xs sm:flex-row sm:text-base">
                <p>{formatDate(room.check_in_date)}</p>
                <p><span className="mr-1 sm:mx-2">～</span>{formatDate(room.check_out_date)}</p>
              </div>
            </div>
          </div>
          <p className="my-auto hidden mr-2 text-stone-500 sm:block sm:my-auto sm:text-right ">詳細 &rarr;</p>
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
            <p className="flex justify-center p-3 font-medium">閉じる<ChevronUp /></p> :
            <p onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }) }} className="flex justify-center p-3">すべて表示<ChevronDown /></p>
          }
        </button>
      }
    </>
  );
}