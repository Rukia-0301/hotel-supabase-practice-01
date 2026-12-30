'use client';

import { formatDate } from "@/app/components/formatDate";
import { formatNumber } from "@/app/components/formaNumber";
import { type Booking } from "@/types/booking";
import { type RoomType } from "@/types/roomType";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, ChevronUp, ArrowRight } from "lucide-react";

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
      <li key={room.id} className="bg-white">
        <div className="w-full h-48 rounded-t-lg bg-stone-400"></div>
        <div className="rounded-b-lg border border-t-0 border-stone-300">
          <div className="p-5">
            <span className="tracking-[0.25rem] text-xs text-[#A58D72] sm:text-sm">ROOM TYPE</span>
            <h2 className="mt-1 mb-5 font-medium text-base/tight sm:text-lg/tight">{roomType.name}</h2>
            <div className="py-6 flex flex-col border-t border-stone-300 sm:flex-row sm:gap-4 sm:items-center">
              <div className="grow flex-shrink-0 flex items-center pb-6 max-[319px]:flex-col max-[319px]:items-start sm:pl-3 sm:flex-col sm:items-start sm:pb-0">
                <div>
                  <span className="text-xs pl-[1px] sm:font-normal text-[#A58D72]">CHECK-IN</span>
                  <p className="text-xs/none text-stone-500 sm:text-sm">チェックイン</p>
                </div>
                <p className="ml-auto text-lg max-[319px]:m-[8px_0_0] sm:m-[8px_0_0] sm:text-xl">{formatDate(room.check_in_date)}</p>
              </div>
              <ArrowRight strokeWidth={1.25} className="hidden text-[#A58D72] sm:block" />
              <div className="grow flex-shrink-0 flex items-center pt-6 border-t border-stone-200 max-[319px]:flex-col max-[319px]:items-start sm:pl-3 sm:flex-col sm:items-start sm:pt-0 sm:border-none">
                <div>
                  <span className="text-xs pl-[1px] sm:font-normal text-[#A58D72]">CHECK-OUT</span>
                  <p className="text-xs/none text-stone-500 sm:text-sm">チェックアウト</p>
                </div>
                <p className="ml-auto text-lg max-[319px]:m-[8px_0_0] sm:m-[8px_0_0] sm:text-xl">{formatDate(room.check_out_date)}</p>
              </div>
            </div>
            <div className="py-4 flex flex-col border-t border-[#A58D72] sm:py-6 sm:flex-row sm:items-end">
              <div>
                <span className="tracking-[0.1rem] text-xs text-[#A58D72] sm:text-sm">TOTAL AMOUNT</span>
                <h2 className="text-base/tight sm:text-lg">合計金額</h2>
              </div>
              <div className="ml-auto flex items-end max-[319px]:mt-3">
                <p className="text-xl/none sm:text-2xl/none">{formatNumber(room.total_price)}</p>
                <span className="inline-block ml-1 mb-[2px] text-base/none">円</span>
              </div>
            </div>

            <Link href={`/account/bookingDetails/${room.id}`} className="block px-3 py-[14px] rounded-lg text-center bg-[#A58D72] text-white sm:px-4">予約詳細へ</Link>
          </div>
        </div>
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
        <button onClick={() => { setIsOpen((prev) => !prev) }} className="mt-4 w-full rounded-lg text-[#59483B] bg-[#E6DFD5]">
          {isOpen ?
            <p onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }) }} className="p-3 flex justify-center">閉じる<ChevronUp /></p> :
            <p className="p-3 flex justify-center gap-1">すべて表示<ChevronDown strokeWidth={1.25} /></p>
          }
        </button>
      }
    </>
  );
}