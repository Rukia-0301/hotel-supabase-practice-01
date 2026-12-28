import isLoggedIn from "@/lib/auth/isLoggedIn";
import Link from "next/link";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import SubmitButton from "./SubmitButton";
import { createBooking } from "./actions";
import { isValidDateString } from "@/app/components/isValidDateString";
import { isNumber } from "@/app/components/isNumber";
import { formatDate } from "@/app/components/formatDate";
import { formatNumber } from "@/app/components/formaNumber";
import { ArrowRight, ChevronLeft } from "lucide-react";

type BookingConfirmPage = {
  params: Promise<{ roomSlug: string }>;
  searchParams: Promise<{
    checkIn: string;
    checkOut: string;
    guests: string;
  }>;
}

export default function BookingConfirmPage({ params, searchParams }: BookingConfirmPage) {

  return (
    <main className="flex-1 flex bg-[#F6F3EF]">
      <div className="flex flex-col max-w-xl w-11/12 mx-auto pt-14 pb-10 sm:pt-16">
        <span className="mt-4 tracking-[0.25rem] font-medium text-xs text-[#A58D72] sm:text-sm">RESERVATION</span>
        <h1 className="font-medium text-xl sm:text-2xl sm:mt-1">予約内容の確認</h1>
        <span className="mt-2 w-8 h-[1px] bg-[#A58D72] sm:mt-4 sm:w-10"></span>
        <p className="my-3 text-xs text-stone-500 sm:my-4 sm:text-sm">以下の内容で予約を行います。<br className="sm:hidden" />内容にお間違いがなければ、予約確定へお進みください。</p>
        <Suspense fallback={<p className="flex-1 flex justify-center items-center">予約内容を確認中...</p>}>
          <BookingDetails
            params={params}
            searchParams={searchParams}
          />
        </Suspense>
      </div>
    </main>
  );
}

async function BookingDetails({ params, searchParams }: BookingConfirmPage) {
  const { roomSlug } = await params;
  let { checkIn, checkOut, guests } = await searchParams;
  const loggedIn = await isLoggedIn();
  const supabase = await createClient();

  const todayString = new Date().toLocaleDateString('sv-SE', {
    timeZone: 'Asia/Tokyo',
  });

  const guestsNumber = Number(guests);

  if (!isValidDateString(checkIn) || checkIn < todayString) {
    checkIn = '';
  }

  if (!isValidDateString(checkOut) || checkOut <= todayString) {
    checkOut = '';
  }

  const { data: room, error } = await supabase
    .from('01__room_types')
    .select('*')
    .eq('slug', roomSlug)
    .single()
    ;
  if (!room || error) {
    console.error('客室情報の取得に失敗しました。', { code: error });
    return <p className="mt-32 text-center">客室情報の取得に失敗しました。</p>
  }

  const diffDays = (Date.parse(checkOut) - Date.parse(checkIn)) / 86400000;
  const totalAmount = room.price_per_night * diffDays * guestsNumber;

  const confirmButton = <SubmitButton />;

  const bookingParams = new URLSearchParams({
    checkIn,
    checkOut,
    guests,
  });

  const authButton =
    <>
      <Link href={`/login?next=${encodeURIComponent(`/booking/${roomSlug}/confirm?${bookingParams}`)}`} className="block w-full text-center mt-4 py-3 font-bold border border-[#bf4d36] bg-white text-[#bf4d36]">新規登録 ・ ログイン</Link>
      <p className="text-center text-sm mt-2 text-stone-500">※予約を確定するにはログインする必要があります。</p>
    </>
    ;
  const invalidDateMessage =
    <div className="flex items-center justify-center mt-4 text-red-600">不正な日付が含まれています。予約内容を修正してください。</div>
    ;

  const isBookingValid =
    isValidDateString(checkIn) &&
    isValidDateString(checkOut) &&
    checkIn >= todayString &&
    checkIn < checkOut &&
    Number.isInteger(guestsNumber) &&
    guestsNumber >= 1 &&
    isNumber(totalAmount);

  return (
    <>
      <div className="mt-4 border border-stone-300 rounded-lg bg-white">
        <div className="w-full h-64 rounded-t-lg bg-stone-400"></div>
        <div className="p-5">
          <span className="tracking-[0.25rem] text-xs text-[#A58D72] sm:text-sm">ROOM TYPE</span>
          <p className="mb-5 font-medium text-lg/tight sm:mt-1">{room.name}</p>
          {/* <p className="scrollbar-hidden h-16 text-stone-500 overflow-auto">{room.description}</p> */}
          <div className="pt-4 border-t border-stone-300">
            <div className="flex items-center">
              <h2 className="text-base sm:text-lg">ご宿泊期間</h2>
              <p className="ml-auto px-2 py-1 rounded-lg text-white bg-[#A58D72]">{formatNumber(diffDays)}泊{formatNumber(diffDays + 1)}日</p>
            </div>
            <div className="flex flex-col mt-4 min-[450px]:flex-row min-[450px]:gap-4 min-[450px]:items-center">
              <div className="grow flex-shrink-0 pl-3">
                <p>チェックイン</p>
                <p className="text-lg font-medium">
                  {formatDate(checkIn)}
                  <span className="inline text-sm font-normal text-stone-500 min-[450px]:block min-[450px]:m-0">{formatDate(checkIn) ? '15:00 ～' : '－'}</span>
                </p>
              </div>
              <ArrowRight className="hidden min-[450px]:block" />
              <div className="grow flex-shrink-0 pl-3">
                <p>チェックアウト</p>
                <p className="text-lg font-medium">{formatDate(checkOut)}
                  <span className="inline text-sm font-normal text-stone-500 min-[450px]:block min-[450px]:m-0">{formatDate(checkIn) ? '15:00 ～' : '－'}</span>
                </p>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-stone-300">
            <h2 className="font-bold mb-1">宿泊料金合計</h2>
            <p className="text-right">{formatNumber(diffDays)}泊 1室</p>
            <p className="text-right">大人 &yen;{Number(room.price_per_night).toLocaleString()} &times; {guests}名様</p>
            <p className="text-right font-bold text-xl mt-4">合計　{formatNumber(totalAmount)}円</p>
          </div>

        </div>
      </div>
      {!isBookingValid ? invalidDateMessage :
        loggedIn ? (
          <form action={createBooking}>
            <input type="hidden" name="roomId" value={room.id} />
            <input type="hidden" name="roomSlug" value={roomSlug} />
            <input type="hidden" name="checkIn" value={checkIn} />
            <input type="hidden" name="checkOut" value={checkOut} />
            <input type="hidden" name="guests" value={guestsNumber} />
            {confirmButton}
          </form>) : authButton
      }
      <Link href={`/booking/${roomSlug}?${bookingParams}`} className="flex items-center justify-center mt-4 rounded-lg text-center py-3 text-stone-600 bg-white border border-stone-400">
        <ChevronLeft strokeWidth={1.25} className="mr-4" />
        <p>予約内容を修正</p>
      </Link>
    </>
  );
}