'use client';

import { ActiveBookings } from "@/app/account/components/ActiveBookings";
import { CompletedBookings } from "@/app/account/components/CompletedBookings";
import { type Booking } from "@/types/booking";
import { type RoomType } from "@/types/roomType";
import { useState } from "react";
import { CanceledBookings } from "./CanceledBookings";

type Bookings = {
  activeBookings: Booking[];
  completedBookings: Booking[];
  canceledBookings: Booking[];
  roomTypes: RoomType[];
};

type BookingTabs = 'active' | 'completedBookings' | 'canceled';

export function BookingTabs({activeBookings, completedBookings, canceledBookings, roomTypes}: Bookings) {
  const [activeTab, setActiveTab] = useState<BookingTabs>('active');

  return (
    <>
      <div className="mt-2 flex text-[10px] sm:text-xs">
        <button className={`flex-1 py-4 border-b border-gray-700`}>現在のご予約</button>
        <button className={`flex-1 py-4 border-b border-gray-700`}>過去のご予約</button>
        <button className={`flex-1 py-4 border-b border-gray-700`}>キャンセル済み</button>
      </div>
      <ActiveBookings bookings={activeBookings} roomTypes={roomTypes} />
      <CompletedBookings bookings={completedBookings} roomTypes={roomTypes} />
      <CanceledBookings bookings={canceledBookings} roomTypes={roomTypes} />
    </>
  );}