'use client';
import { ChangeEvent, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { isValidDateString } from "./isValidDateString";

type DateSearchProps = {
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: string;
  searchPath?: string;
}

export function DateSearch({ initialCheckIn = '', initialCheckOut = '', initialGuests = '2', searchPath = '/' }: DateSearchProps) {

  if(!isValidDateString(initialCheckIn)) {
    initialCheckIn = '';
  }

  if(!isValidDateString(initialCheckOut)) {
    initialCheckOut = '';
  }

  const today = new Date();
  const todayString = today.toLocaleDateString('sv-SE', {timeZone: 'Asia/Tokyo'});

  const defaultCheckInDate = !initialCheckIn || initialCheckIn < todayString ? todayString : initialCheckIn; 

  const baseCheckOutDate = new Date(defaultCheckInDate);
  const defaultCheckOutDate = !initialCheckOut || defaultCheckInDate >= initialCheckOut ? new Date(baseCheckOutDate.setDate(baseCheckOutDate.getDate() + 1)).toLocaleDateString('sv-SE') : initialCheckOut;

  const baseMinDate = new Date(today);
  const defaultMinCheckOutDate = new Date(baseMinDate.setDate(baseMinDate.getDate() + 1)).toLocaleDateString('sv-SE');


  const [checkInDate, setCheckInDate] = useState(defaultCheckInDate);
  const [checkOutDate, setCheckOutDate] = useState(defaultCheckOutDate);

  const router = useRouter();
  useEffect(() => {
    if (!checkInDate || !checkOutDate || checkInDate >= checkOutDate) {
      return;
    }
    if (checkInDate === initialCheckIn && checkOutDate === initialCheckOut) {
      return;
    }
    router.replace(`${searchPath}?checkIn=${checkInDate}&checkOut=${checkOutDate}&guests=${initialGuests}`, {scroll: false});
  }, [checkInDate, checkOutDate, initialCheckIn, initialCheckOut, initialGuests, searchPath, router]);

  const handleCheckInDateChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newDate = e.currentTarget.value;
    if (newDate < todayString) {
      return;
    }
    if (newDate >= checkOutDate) {
      const nextDay = new Date(newDate);
      nextDay.setDate(nextDay.getDate() + 1);
      console.log(nextDay);
      setCheckOutDate(nextDay.toLocaleDateString('sv-SE'));
    }
    setCheckInDate(newDate);
  };

  const handleCheckOutDateChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newDate = e.currentTarget.value;
    if (newDate < defaultMinCheckOutDate) {
      return;
    }
    if (newDate <= checkInDate) {
      const prevDate = new Date(newDate);
      prevDate.setDate(prevDate.getDate() - 1);
      setCheckInDate(prevDate.toLocaleDateString('sv-SE'));
    }
    setCheckOutDate(newDate);
  };

  return (
    <div className="flex flex-row items-start gap-4 mb-4 max-[450px]:flex-col">
      <label className="w-full flex flex-col items-start">
        <p className="inline-block mb-1 text-stone-500">チェックイン</p>
        <input type="date" min={todayString} value={checkInDate} onChange={handleCheckInDateChange} className="w-full px-4 py-3 text-base bg-white border border-stone-300 rounded-lg cursor-pointer" />
      </label>
      <label className="w-full flex flex-col items-start">
        <p className="inline-block mb-1 text-stone-500">チェックアウト</p>
        <input type="date" min={defaultMinCheckOutDate} value={checkOutDate} onChange={handleCheckOutDateChange} className="w-full px-4 py-3 bg-white text-base border border-stone-300 rounded-lg cursor-pointer" />
      </label>
    </div>
  );
}