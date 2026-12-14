import { formatDate } from "@/app/components/formatDate";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export async function BookingHistory() {
  const supabase = await createClient();
  const { data: userData, error: userDataError } = await supabase.auth.getClaims();
  if (!userData || userDataError) {
    console.error('予約情報の取得に失敗しました');
    return <p className="my-4 text-center">予約情報の取得に失敗しました</p>;
  }

  const userId = userData.claims.sub;
  const todayString = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Tokyo' });

  const { data: bookingData, error: bookingDataError } = await supabase
    .from('01__bookings')
    .select(`*`)
    .eq('user_id', userId)
    .lt('check_out_date', todayString)
    .order('check_in_date')
    ;
  if (bookingDataError) {
    console.error('予約情報の取得に失敗しました');
    return <p className="my-4 text-center">予約情報の取得に失敗しました</p>;
  }
  if (!bookingData || bookingData.length === 0) {
    return <p className="my-4 text-xs text-center">過去のご予約はありません</p>
  }

  const bookedRoomTypeIds = bookingData.map((room) => {
    return room.room_type_id;
  });

  const { data: roomTypesData, error: roomTypesDataError } = await supabase
    .from('01__room_types')
    .select('*')
    .in('id', bookedRoomTypeIds)
    ;
  if (!roomTypesData || roomTypesDataError) {
    console.error('予約履歴の取得に失敗しました');
    return <p className="my-4 text-center sm:text-sm">客室情報の取得に失敗しました</p>;
  }

  const roomList = bookingData.map((room) => {
    const roomType = roomTypesData.find((item) => {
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