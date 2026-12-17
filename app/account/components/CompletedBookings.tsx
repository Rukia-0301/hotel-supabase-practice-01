import { formatDate } from "@/app/components/formatDate";
import { type Booking } from "@/types/booking";
import { type RoomType } from "@/types/roomType";
import Link from "next/link";

type CompletedBookings = {
  bookings: Booking[];
  roomTypes: RoomType[];
};

export function CompletedBookings({bookings, roomTypes}: CompletedBookings) {
  if (bookings.length === 0) {
    return <p className="my-4 text-xs text-center">過去のご予約はありません</p>
  }

  const roomList = bookings.map((room) => {
    const roomType = roomTypes.find((item) => {
      return item.id === room.room_type_id;
    });
    if (!roomType) return null;

    return (
      <li key={room.id} className="rounded-lg border border-gray-300">
        <Link href={`/account/bookingDetails/${room.id}`} className="flex flex-col gap-3 p-2 sm:flex-row">
          <div className="flex-1 flex gap-3">
            <div className="flex-1 bg-gray-400"></div>
            <div className="flex-[2] p-1 sm:flex-[3]">
              <h3 className="font-medium">{roomType.name}</h3>
              <div className="mt-1 flex flex-col text-xs sm:flex-row sm:text-base">
                <p>{formatDate(room.check_in_date)}</p>
                <p><span className="mr-1 sm:mx-2">～</span>{formatDate(room.check_out_date)}</p>
              </div>
            </div>
          </div>
          <p className="my-auto hidden mr-2 text-gray-500 sm:block sm:my-auto sm:text-right ">詳細 &rarr;</p>
        </Link>
      </li>
    )
  });

  return (
    <ul className="flex flex-col gap-3">
      {roomList}
    </ul>
  );
}