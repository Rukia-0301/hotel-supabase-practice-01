
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { formatDate } from "@/app/components/formatDate";


type BookingData = {
  params: Promise<{bookingId: string}>;
}

export async function BookingData({params}: BookingData) {
  const supabase = await createClient();
  const {data: userData, error: userDataError} = await supabase.auth.getClaims();
  if (!userData || userDataError) {
    console.error('ユーザーデータの取得に失敗しました。');
    return;
  }

  const userId = userData.claims.sub;

  if(!userId) {
    return (
      <>
        <p className="text-center mt-10">予約情報を表示するにはログインが必要です。</p>
        <Link href={`/`} className="block w-full text-center mt-12 p-3 font-bold border border-neutral-800 bg-neutral-800 text-white">ログイン</Link>
      </>
    );
  }

  const {bookingId} = await params;

  const {data: bookingData, error: bookingDataError} = await supabase
    .from('01__bookings')
    .select('*')
    .eq('id', bookingId)
    .single()
  ;
  if (!bookingData || bookingDataError) {
    console.error('予約情報の取得に失敗しました。');
    return (
      <>
        <p className="text-center mt-10">予約情報の取得に失敗しました。</p>
        <Link href={`/account`} className="block w-full text-center mt-12 p-3 font-bold border border-neutral-800 bg-neutral-800 text-white">マイページへ</Link>
      </>
    );
  }

  const roomTypeId = bookingData.room_type_id;

  const {data: roomTypeData, error: roomTypeDataError} = await supabase
    .from('01__room_types')
    .select('name')
    .eq('id', roomTypeId)
    .single()
  ;
  if (!roomTypeData || roomTypeDataError) {
    console.error('予約情報の取得に失敗しました。');
    return (
      <>
        <p className="text-center mt-10">予約情報の取得に失敗しました。</p>
        <Link href={`/account`} className="block w-full text-center mt-12 p-3 font-bold border border-neutral-800 bg-neutral-800 text-white">マイページへ</Link>
      </>
    );
  }

  const diffDays = (Date.parse(bookingData.check_out_date) - Date.parse(bookingData.check_in_date)) / 86400000;
  const today = new Date().toLocaleDateString('sv-SE', {timeZone: 'Asia/Tokyo'});
  const bookingStatus = bookingData.status === 'confirmed' && bookingData.check_out_date < today ?
        <p className="px-4 py-2 rounded-lg text-[#606873] bg-[#F0F1F3]">宿泊済み</p> :
        bookingData.status === 'confirmed' ? <p className="px-4 py-2 rounded-lg text-[#347849] bg-[#EDF8F0]">確定済み</p> :
        bookingData.status === 'canceled' && <span className="px-4 py-2 rounded-lg text-[#B54A4A] bg-[#FFF0F0]">キャンセル済み</span>;

  return (
    <>
      <dl className="grid grid-cols-1 gap-x-4 gap-y-2 items-center sm:grid-cols-[max-content_1fr] sm:gap-x-8 sm:gap-y-3">
        <dt className="font-bold">予約状況</dt>
        <dd className="flex pb-4 border-b border-stone-300 sm:border-0 sm:pb-0"><span className="hidden pl-[1px] mr-8 bg-stone-400 sm:inline-flex"></span>
          {bookingStatus}
        </dd>
        <dt className="mt-2 font-bold sm:mt-0">客室名</dt>
        <dd className="flex pb-4 border-b border-stone-300 sm:border-0 sm:pb-0"><span className="hidden pl-[1px] mr-8 bg-stone-400 sm:inline-flex"></span>
          <span className="py-2">{roomTypeData.name}</span>
        </dd>
        <dt className="mt-2 font-bold sm:mt-0">チェックイン</dt>
        <dd className="flex pb-4 border-b border-stone-300 sm:border-0 sm:pb-0"><span className="hidden pl-[1px] mr-8 bg-stone-400 sm:inline-flex"></span>
          <span className="py-2">{formatDate(bookingData.check_in_date)}<span className="mr-4"></span>15:00 ～</span>
        </dd>
        <dt className="mt-2 font-bold sm:mt-0">チェックアウト</dt>
        <dd className="flex pb-4 border-b border-stone-300 sm:border-0 sm:pb-0"><span className="hidden pl-[1px] mr-8 bg-stone-400 sm:inline-flex"></span>
          <span className="py-2">{formatDate(bookingData.check_out_date)}<span className="mr-4"></span>～ 11:00</span>
        </dd>
        <dt className="mt-2 font-bold sm:mt-0">宿泊日数</dt>
        <dd className="flex pb-4 border-b border-stone-300 sm:border-0 sm:pb-0"><span className="hidden pl-[1px] mr-8 bg-stone-400 sm:inline-flex"></span>
          <span className="py-2">{diffDays}泊{diffDays + 1}日</span>
        </dd>
        <dt className="mt-2 font-bold sm:mt-0">人数</dt>
        <dd className="flex pb-4 border-b border-stone-300 sm:border-0 sm:pb-0"><span className="hidden pl-[1px] mr-8 bg-stone-400 sm:inline-flex"></span>
          <span className="py-2">{bookingData.guests_count}名</span>
        </dd>
        <dt className="mt-2 font-bold sm:mt-0">料金</dt>
        <dd className="flex"><span className="hidden pl-[1px] mr-8 bg-stone-400 sm:inline-flex"></span>
          <span className="py-2">{Number(bookingData.total_price).toLocaleString()} 円</span>
        </dd>
      </dl>
    </>
  );
}