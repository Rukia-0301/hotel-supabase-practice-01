import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { getRoomAvailability } from "@/lib/rooms/getRoomAvailability";
import { formatNumber } from "./formaNumber";
import { ChevronRight } from "lucide-react";

type RoomListProps = {
  checkIn?: string;
  checkOut?: string;
  guests?: string;
}

export async function RoomList({ checkIn = '', checkOut = '', guests = '2' }: RoomListProps) {
  if (!checkIn || !checkOut || !guests) return;
  const supabase = await createClient();
  const { data: roomTypesData, error: roomTypesDataError } = await supabase
    .from('01__room_types')
    .select('*')
    .order('price_per_night')
    ;
  if (roomTypesDataError) {
    console.error('客室情報の取得に失敗しました');
    return <p className="text-center mt-10">客室情報の取得に失敗しました。</p>
  };

  let availability;

  try {
    availability = await getRoomAvailability({ checkIn, checkOut });
    if (!availability) {
      throw new Error('客室情報の取得に失敗しました');
    }
  } catch (error) {
    console.error(error);
    return <p className="text-center mt-10">客室情報の取得に失敗しました。</p>;
  }

  const roomList = roomTypesData.map((room) => {
    const roomAvailability = availability[room.id];

    const totalRooms = roomAvailability.total ?? 0;
    const remainingRooms = roomAvailability.remaining ?? 0;
    const diffDays = (Date.parse(checkOut) - Date.parse(checkIn)) / 86400000;

    const bookingParams = new URLSearchParams({
      checkIn,
      checkOut,
      guests,
    });

    return (
      <li key={room.id} className="relative rounded-lg bg-white shadow-[0_0_7px] shadow-stone-400/50 transition hover:backdrop-brightness-95">
        <Link href={`/booking/${room.slug}?${bookingParams}`}>
          <div className=" w-full h-60 rounded-t-lg bg-stone-400"></div>
          <div className="p-4 sm:p-5">
          <span className="mt-4 tracking-[0.25rem] font-medium text-[10px] text-[#A58D72] sm:text-sm">ROOM TYPE</span>
            <h2 className="text-base font-medium sm:text-xl">{room.name}</h2>
            <p className="text-stone-500 mt-4 mb-4">定員 {room.capacity <= 1 ? room.capacity : `1～${room.capacity}`}名</p>
            <div className="flex items-center pt-6 border-t-2 border-stone-200">
              <div>
                <span className="text-stone-500">1名あたり</span>
                <p className="text-2xl">&yen;{formatNumber(room.price_per_night * diffDays)} ～</p>
              </div>
              <div className="ml-auto p-2 rounded-full text-white bg-[#A58D72] sm:p-3">
                <ChevronRight />
              </div>
            </div>
          </div>
          <p className={`absolute top-2 right-2 flex items-center text-xs font-medium py-1 px-3 rounded-full bg-white ${remainingRooms <= 0 ? ' text-red-700' :
              remainingRooms < totalRooms / 3 || remainingRooms <= 1 ? 'text-orange-700' : 'text-green-700'} sm:text-sm sm:py-2 sm:px-4 sm:top-3 sm:right-3`}>
            <span className="inline-block mr-1 size-1.5 rounded-full bg-current sm:size-2 sm:mr-2"></span>
            {remainingRooms <= 0 ? '満室' : `残り${remainingRooms}部屋`}
          </p>
        </Link>
      </li>
    );
  });

  return (
    <ul className="flex flex-col gap-4">
      {roomList}
    </ul>
  );
}
