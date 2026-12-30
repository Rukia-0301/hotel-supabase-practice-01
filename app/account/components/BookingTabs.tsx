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
      <div className="relative mt-4 mb-4 flex items-center overflow-scroll scrollbar-hidden rounded-t-xl">
        <button
          ref={(element) => { tabsRef.current.active = element }}
          onClick={() => { handleTabClick('active'); }}
          className={`grow flex-shrink-0 flex flex-col gap-1 p-4 border-b-2 border-[#E6DFD5] outline-stone-700 sm:py-4
          ${activeTab === 'active' ? 'bg-[#F3EDE5]' : 'bg-white'}`}>
          <span className={`text-[10px] font-light tracking-[0.2rem] sm:text-xs sm:font-normal
            ${activeTab === 'active' ? 'text-[#9B846B]' : 'text-[#A69A8C]'}`}>UPCOMING</span>
          <span className={`text-xs sm:text-sm
            ${activeTab === 'active' ? 'text-[#59483B]' : 'text-[#81766A]'}`}>現在のご予約</span>
        </button>
        <button
          ref={(element) => { tabsRef.current.completed = element }}
          onClick={() => { handleTabClick('completed'); }}
          className={`grow flex-shrink-0 flex flex-col gap-1 p-4 border-b-2 border-[#E6DFD5] outline-stone-700 sm:py-4
          ${activeTab === 'completed' ? 'bg-[#F3EDE5]' : 'bg-white'}`}>
          <span className={`text-[10px] font-light tracking-[0.2rem] sm:text-xs sm:font-normal
            ${activeTab === 'completed' ? 'text-[#9B846B]' : 'text-[#A69A8C]'}`}>PAST</span>
          <span className={`text-xs sm:text-sm
            ${activeTab === 'completed' ? 'text-[#59483B]' : 'text-[#81766A]'}`}>過去のご予約</span>
        </button>
        <button
          ref={(element) => { tabsRef.current.canceled = element }}
          onClick={() => { handleTabClick('canceled'); }}
          className={`grow flex-shrink-0 flex flex-col gap-1 p-4 border-b-2 border-[#E6DFD5] outline-stone-700 sm:py-4
          ${activeTab === 'canceled' ? 'bg-[#F7EDE9]' : 'bg-white'}`}>
          <span className={`text-[10px] font-light tracking-[0.2rem] sm:text-xs sm:font-normal
            ${activeTab === 'canceled' ? 'text-[#965F59]' : 'text-[#A69A8C]'}`}>CANCELED</span>
          <span className={`text-xs sm:text-sm
            ${activeTab === 'canceled' ? 'text-[#965F59]' : 'text-[#81766A]'}`}>キャンセル済み</span>
        </button>
        <span
          style={indicator}
          onAnimationEnd={() => { setIsAnimate(false) }}
          className={`absolute bottom-0 border-b-2 ${isAnimate && `transition-all animate-[indicator-shrink_250ms_ease-in-out]`}
            ${activeTab === 'canceled' ? 'border-[#965F59]' : 'border-[#A58D72]'}
          `}
        ></span>
      </div>
      <div>
        { activeTab === 'active' && <ActiveBookings bookings={activeBookings} roomTypes={roomTypes} />}
        { activeTab === 'completed' && <CompletedBookings bookings={completedBookings} roomTypes={roomTypes} />}
        { activeTab === 'canceled' && <CanceledBookings bookings={canceledBookings} roomTypes={roomTypes} />}
      </div>
    </>
  );
}