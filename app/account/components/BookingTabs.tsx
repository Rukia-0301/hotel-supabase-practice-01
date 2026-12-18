'use client';

import { ActiveBookings } from "@/app/account/components/ActiveBookings";
import { CompletedBookings } from "@/app/account/components/CompletedBookings";
import { type Booking } from "@/types/booking";
import { type RoomType } from "@/types/roomType";
import { useState, useRef, useLayoutEffect } from "react";
import { CanceledBookings } from "./CanceledBookings";

type Bookings = {
  activeBookings: Booking[];
  completedBookings: Booking[];
  canceledBookings: Booking[];
  roomTypes: RoomType[];
};

type BookingTabs = 'active' | 'completed' | 'canceled';

export function BookingTabs({ activeBookings, completedBookings, canceledBookings, roomTypes }: Bookings) {
  const [activeTab, setActiveTab] = useState<BookingTabs>('active');
  const [indicator, setIndicator] = useState({ width: 0, left: 0 });
  const [isAnimate, setIsAnimate] = useState(false);

  const firstTabRef = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    const tab = firstTabRef.current;
    if (!tab) return;
    setIndicator({ width: tab.offsetWidth, left: tab.offsetLeft });
  }, []);

  const handleTabClick = (e: React.MouseEvent<HTMLButtonElement>, tab: BookingTabs) => {
    if (activeTab === tab) return;
    setIndicator({ width: e.currentTarget.offsetWidth, left: e.currentTarget.offsetLeft });
    setActiveTab(tab);
    setIsAnimate(true);
  }

  return (
    <>
      <div className="relative mt-2 mb-4 flex text-[10px] overflow-scroll scrollbar-hidden sm:text-xs">
        <button
          ref={firstTabRef}
          onClick={(e) => {
            handleTabClick(e, 'active');
          }}
          className={`grow flex-shrink-0 px-3 py-4 outline-gray-700 ${activeTab === 'active' && 'font-medium'}`}>現在のご予約</button>
        <button
          onClick={(e) => {
            handleTabClick(e, 'completed');
          }}
          className={`grow flex-shrink-0 px-3 py-4 outline-gray-700 ${activeTab === 'completed' && 'font-medium'}`}>過去のご予約</button>
        <button
          onClick={(e) => {
            handleTabClick(e, 'canceled');
          }}
          className={`grow flex-shrink-0 px-3 py-4 outline-gray-700 text-red-400 ${activeTab === 'canceled' && 'font-medium'}`}>キャンセル済み</button>
        <span
          style={indicator}
          onAnimationEnd={() => { setIsAnimate(false) }}
          className={`absolute bottom-0 transition-all duration-[250ms] ${isAnimate && `animate-[indicator-shrink_250ms_ease-in-out]`} border-b border-gray-700 ${activeTab === 'canceled' && 'border-red-400'}`}
        ></span>
      </div>
      <div className="px-1">
        <ActiveBookings bookings={activeBookings} roomTypes={roomTypes} />
        <CompletedBookings bookings={completedBookings} roomTypes={roomTypes} />
        <CanceledBookings bookings={canceledBookings} roomTypes={roomTypes} />
      </div>
    </>
  );
}