import { type Booking } from "@/types/booking";
import { type RoomType } from "@/types/roomType";

type CanceledBookings = {
  bookings: Booking[];
  roomTypes: RoomType[];
};

export function CanceledBookings({bookings, roomTypes}: CanceledBookings) {
  return (
    <p>キャンセル</p>
  );
}