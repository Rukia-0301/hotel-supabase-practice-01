'use client';

import { formatDate } from "@/app/components/formatDate";
import { type Booking } from "@/types/booking";
import { type RoomType } from "@/types/roomType";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

type ActiveBookings = {
  bookings: Booking[];
  roomTypes: RoomType[]
};

export function ActiveBookings({ bookings, roomTypes }: ActiveBookings) {
  if (bookings.length === 0) {
    return <p className="mt-4 w-full h-60 flex justify-center items-center text-xs text-stone-500 sm:text-sm">現在ご予約中の客室はありません</p>
  }

  const roomList = bookings.map((room) => {
    const roomType = roomTypes.find((roomType) => {
      return roomType.id === room.room_type_id;
    });
    if (!roomType) return null;

    return (
      <li key={room.id}>
        <div className="w-full h-48 rounded-t-lg bg-stone-400"></div>
        <div className="border-x border-stone-300">
          <h3 className="p-4 font-medium">{roomType.name}</h3>
          <div className="flex flex-col gap-4 p-4 pt-0 sm:grid sm:grid-cols-2 sm:px-6">
            <div className="flex flex-col gap-2 sm:border-r">
              <p className="font-medium text-xs text-stone-500 sm:text-sm">チェックイン</p>
              <p>{formatDate(room.check_in_date)}</p>
            </div>
            <div className="flex flex-col gap-2 sm:pl-2">
              <p className="font-medium text-xs text-stone-500 sm:text-sm">チェックアウト</p>
              <p>{formatDate(room.check_out_date)}</p>
            </div>
          </div>
          <div className="flex items-center font-medium p-4 border-t border-stone-300">
            <p>宿泊料金合計</p>
            <p className="ml-auto text-base sm:text-lg">{(room.total_price).toLocaleString()}円</p>
          </div>
        </div>
        <Link href={`/account/bookingDetails/${room.id}`} className="block px-3 py-[14px] rounded-b-lg text-center bg-neutral-800 text-white sm:px-4">予約詳細へ</Link>
      </li>
    );
  });

  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <ul className={`flex flex-col gap-4 ${!isOpen && `[&>li:nth-child(n+2)]:hidden`}`}>
        {roomList}
      </ul>
      {roomList.length > 1 &&
        <button onClick={() => { setIsOpen((prev) => !prev) }} className="mt-4 w-full text-stone-500 bg-stone-100 font-medium">
          {isOpen ?
            <p onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }) }} className="p-3 flex justify-center">閉じる<ChevronUp /></p> :
            <p className="p-3 flex justify-center">すべて表示<ChevronDown /></p>
          }
        </button>
      }
    </>
  );
}