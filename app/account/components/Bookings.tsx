import { createClient } from "@/lib/supabase/server";
import { type Booking } from "@/types/booking";
import { type RoomType } from "@/types/roomType";
import { BookingTabs } from "./BookingTabs";

export async function Bookings() {
  const supabase = await createClient();
  const { data: userData, error: userDataError } = await supabase.auth.getClaims();
  if (!userData || userDataError) {
    console.error('予約情報の取得に失敗しました');
    return <p className="my-4 text-center">情報の取得に失敗しました</p>;
  }
  const userId = userData.claims.sub;

  const { data: allBookings, error: allBookingsError } = await supabase
    .from('01__bookings')
    .select('*')
    .eq('user_id', userId)
    .order('created_at')
    ;
  if (!allBookings || allBookingsError) {
    console.error('予約情報の取得に失敗しました');
    return <p className="my-4 text-center">予約情報の取得に失敗しました</p>
  }

  const { data: roomTypesData, error: roomTypesDataError } = await supabase
    .from('01__room_types')
    .select('*')
    ;
  if (!roomTypesData || roomTypesDataError) {
    console.error('客室情報の取得に失敗しました');
    return <p className="my-4 text-center">客室情報の取得に失敗しました</p>;
  }

  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Tokyo' });

  const activeBookings = allBookings.filter((booking) => {
    return today < booking.check_out_date;
  });

  const completedBookings = allBookings.filter((booking) => {
    return today > booking.check_out_date;
  });

  const canceledBookings = allBookings.filter((booking) => {
    return booking.status === 'canceled';
  });

  return (
    <div className="mt-2 sm:mt-4">
      <BookingTabs
        activeBookings={activeBookings}
        completedBookings={completedBookings}
        canceledBookings={canceledBookings}
        roomTypes={roomTypesData}
      />
    </div>
  );
}