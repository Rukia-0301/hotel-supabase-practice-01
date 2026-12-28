'use client';

import { DateSearch } from "@/app/components/DateSearch";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { isNumber } from "@/app/components/isNumber";
import { ChevronDown, LucideUsers2 } from "lucide-react";

type Room = {
  capacity: number;
  created_at: string;
  description: string | null;
  id: string;
  image_url: string | null;
  name: string;
  price_per_night: number;
  slug: string;
}

type RoomPageProps = {
  room: Room;
  roomSlug?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
};

export default function RoomPage({ room, checkIn = '', checkOut = '', guests = '1' }: RoomPageProps) {

  const [guestsString, setGuestsString] = useState(Number(guests) > room.capacity ? '1' : guests);

  const bookingParams = new URLSearchParams({
    checkIn,
    checkOut,
    guests: guestsString,
  }).toString();

  const router = useRouter();
  useEffect(() => {
    if (guests === guestsString) {
      return;
    }
    router.replace(`/booking/${room.slug}?${bookingParams}`, { scroll: false });
  },
    [
      router,
      room.slug,
      bookingParams,
      guests,
      guestsString,
    ]
  );

  const createGuestOptions = () => {
    let options: React.JSX.Element[] = [];
    for (let i = 1; i <= Number(room.capacity); i++) {
      options.push(
        <option key={i} value={i}>{i}名</option>
      );
    }
    return options;
  }

  const diffDays = (Date.parse(checkOut) - Date.parse(checkIn)) / 86400000;
  const totalAmount = room.price_per_night * diffDays * Number(guestsString);

  const formatNumber = (value: number) => {
    return isNumber(value) ? value.toLocaleString() : '－';
  }

  return (
    <>
      <span className="mt-4 tracking-[0.25rem] font-medium text-xs text-[#A58D72] sm:text-sm">ROOM DETAILS</span>
      <h1 className="mb-4 font-medium text-lg sm:text-xl sm:mt-1">{room.name}</h1>
      <div className="bg-stone-400 w-full h-64"></div>
      <div className="px-2 py-4 border-b border-stone-300">
        <p>{room.description}</p>
        <div className="flex items-center mt-8">
          <p className="text-stone-500">定員 1{room.capacity > 1 && `～${room.capacity}`}名</p>
          <span className="ml-auto mt-1 mr-2 flex-shrink-0 text-xs text-stone-500">1名 /</span>
          <p className="flex-shrink-0 text-xl font-medium">&yen;{Number(room.price_per_night).toLocaleString()} ～</p>
        </div>
      </div>
      <div className="py-4 px-2">
        <h2 className="mb-6 font-medium text-base sm:text-lg">ご宿泊条件</h2>
        <DateSearch
          key={`${room.slug}-${checkIn}-${checkOut}-${guestsString}`}
          searchPath={`/booking/${room.slug}`}
          initialCheckIn={checkIn}
          initialCheckOut={checkOut}
          initialGuests={guestsString}
        />
        <label>
          <p className="mb-1 inline-block text-stone-500">宿泊人数</p>
          <div className="relative flex items-center">
            <select
              name="guests"
              onChange={(e) => { setGuestsString(e.currentTarget.value.toString()) }} value={guestsString}
              className="w-full pl-12 py-3 appearance-none rounded-lg text-base border border-stone-300 bg-white cursor-pointer">
              {createGuestOptions()}
            </select>
            <LucideUsers2 size={20} className="absolute left-4 text-stone-500" />
            <ChevronDown size={20} className="absolute right-2 text-stone-500" />
          </div>
        </label>
      </div>
      <div className="mt-4 mb-6 pt-4 rounded-lg bg-[#F6F3EF]">
        <div className="flex items-center px-4 text-stone-500">
          <p>1泊あたり（{guestsString}名）</p>
          <p className="flex-shrink-0 ml-auto">{formatNumber(Number(room.price_per_night) * Number(guestsString))}円</p>
        </div>
        <div className="mt-3 px-4 flex items-center text-stone-500">
          <p>宿泊日数</p>
          <p className="ml-auto flex-shrink-0">{formatNumber(diffDays)}泊{formatNumber(diffDays + 1)}日</p>
        </div>
        <div className="mt-3 px-4 py-4 flex flex-col font-medium border-t border-stone-300 sm:flex-row sm:items-center">
          <p className="text-stone-500">ご宿泊料金合計</p>
          <p className="ml-auto text-2xl sm:text-3xl">{formatNumber(totalAmount)}<span className="ml-1 text-sm text-stone-500 sm:text-base">円</span></p>
        </div>
      </div>
    </>
  )
}
