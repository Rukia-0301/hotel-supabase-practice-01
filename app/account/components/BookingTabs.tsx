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
type TabsRef = {
  active: HTMLButtonElement | null,
  completed: HTMLButtonElement | null,
  canceled: HTMLButtonElement | null,
};

export function BookingTabs({ activeBookings, completedBookings, canceledBookings, roomTypes }: Bookings) {
  const [activeTab, setActiveTab] = useState<BookingTabs>('active');
  const [indicator, setIndicator] = useState({ width: 0, left: 0 });
  const [isAnimate, setIsAnimate] = useState(false);

  const tabsRef = useRef<TabsRef>({ active: null, completed: null, canceled: null });
  useLayoutEffect(() => {
    const updateIndicator = () => {
      const tab = tabsRef.current[activeTab];
      if (!tab) return;
      setIndicator({ width: tab.offsetWidth, left: tab.offsetLeft });
    };
    updateIndicator();

    const observer = new ResizeObserver(updateIndicator);
    Object.values(tabsRef.current).forEach((tabElement) => {
      if (!tabElement) return;
      observer.observe(tabElement);
    });

    return () => {
      observer.disconnect();
    };
  }, [activeTab]);

  const handleTabClick = (tab: BookingTabs) => {
    if (activeTab === tab) return;
    setActiveTab(tab);
    setIsAnimate(true);
  }

  return (
    <>
      <div className="relative mt-2 mb-4 flex text-xs overflow-scroll scrollbar-hidden sm:text-xs">
        <button
          ref={(element) => { tabsRef.current.active = element }}
          onClick={() => { handleTabClick('active'); }}
          className={`grow flex-shrink-0 px-3 py-4 text-[#81766A] border-b-2 border-[#E6DFD5] outline-gray-700 sm:py-5
          ${activeTab === 'active' ? 'font-medium text-stone-500 bg-[#F3EDE5]' : 'bg-white'}`}>
          現在のご予約
        </button>
        <button
          ref={(element) => { tabsRef.current.completed = element }}
          onClick={() => { handleTabClick('completed'); }}
          className={`grow flex-shrink-0 px-3 py-4 text-[#81766A] border-b-2 border-[#E6DFD5] outline-gray-700 sm:py-5
          ${activeTab === 'completed' ? 'font-medium bg-[#F3EDE5]' : 'bg-white'}`}>
          過去のご予約
        </button>
        <button
          ref={(element) => { tabsRef.current.canceled = element }}
          onClick={() => { handleTabClick('canceled'); }}
          className={`grow flex-shrink-0 px-3 py-4 text-[#81766A] border-b-2 border-[#E6DFD5] outline-gray-700 sm:py-5
          ${activeTab === 'canceled' ? 'font-medium text-red-500 bg-[#F7EDE9]' : 'bg-white'}`}>
          キャンセル済み
        </button>
        <span
          style={indicator}
          onAnimationEnd={() => { setIsAnimate(false) }}
          className={`absolute bottom-0 border-b-2 ${isAnimate && `transition-all animate-[indicator-shrink_250ms_ease-in-out]`}
            ${activeTab === 'canceled' ? 'border-red-500' : 'border-[#A58D72]'}
          `}
        ></span>
      </div>
      <div className="px-3">
        { activeTab === 'active' && <ActiveBookings bookings={activeBookings} roomTypes={roomTypes} />}
        { activeTab === 'completed' && <CompletedBookings bookings={completedBookings} roomTypes={roomTypes} />}
        { activeTab === 'canceled' && <CanceledBookings bookings={canceledBookings} roomTypes={roomTypes} />}
      </div>
    </>
  );
}