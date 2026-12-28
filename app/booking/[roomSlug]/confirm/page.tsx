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
        <span className="mt-2 w-8 h-[1px] bg-[#A58D72] sm:mt-3 sm:h-[2px] sm:w-10"></span>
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

  const submitButton = <SubmitButton />;

  const bookingParams = new URLSearchParams({
    checkIn,
    checkOut,
    guests,
  });

  const authButton =
    <>
      <Link href={`/login?next=${encodeURIComponent(`/booking/${roomSlug}/confirm?${bookingParams}`)}`} className="block w-full text-center py-3 font-medium border border-[#bf4d36] bg-white text-[#bf4d36]">新規登録 ・ ログイン</Link>
      <p className="text-center text-sm mt-2 text-stone-500">※予約を確定するにはログインする必要があります。</p>
    </>
    ;
  const invalidDateMessage =
    <div className="flex items-center justify-center mt-6 text-red-700">ご指定の日程はご利用いただけません</div>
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
      <div className="mt-4 w-full h-64 rounded-t-xl bg-stone-400"></div>
      <div className="border border-stone-300 border-t-0 rounded-b-xl bg-white">
        <div className="p-5">
          <span className="tracking-[0.25rem] text-xs text-[#A58D72] sm:text-sm">ROOM TYPE</span>
          <h2 className="mb-5 font-medium text-lg/tight sm:mt-1">{room.name}</h2>
          {/* <p className="scrollbar-hidden h-16 text-stone-500 overflow-auto">{room.description}</p> */}
          <div className="pt-4 pb-6 border-t border-stone-300">
            <div className="flex items-center">
              <h2 className="text-base sm:text-lg">ご宿泊期間</h2>
              <p className="ml-auto px-2 py-1 rounded-lg text-white bg-stone-500">{formatNumber(diffDays)}泊{formatNumber(diffDays + 1)}日</p>
            </div>
            <div className="flex flex-col mt-6 min-[450px]:flex-row min-[450px]:gap-4 min-[450px]:items-center">
              <div className="grow flex-shrink-0 min-[450px]:pl-3">
                <p className="sm:text-sm">チェックイン</p>
                <p className="flex items-center min-[450px]:flex-col min-[450px]:items-start">
                  <span className="text-lg font-medium">{formatDate(checkIn)}</span>
                  <span className="inline ml-6 font-normal text-stone-500 min-[450px]:m-0">{formatDate(checkIn) ? '15:00 ～' : '－'}</span>
                </p>
              </div>
              <ArrowRight className="hidden min-[450px]:block" />
              <div className="mt-6 grow flex-shrink-0 min-[450px]:pl-3 min-[450px]:mt-0">
                <p className="sm:text-sm">チェックアウト</p>
                <p className="flex items-center min-[450px]:flex-col min-[450px]:items-start">
                  <span className="text-lg font-medium">{formatDate(checkOut)}</span>
                  <span className="inline ml-6 font-normal text-stone-500 min-[450px]:m-0">{formatDate(checkIn) ? '11:00' : '－'}</span>
                </p>
              </div>
            </div>
          </div>
          <div className="pt-4 border-t border-stone-300">
            <div className="flex items-center">
              <h2>ご宿泊人数</h2>
              <p className="ml-auto text-base font-medium sm:text-lg">{guests}名様</p>
            </div>
          </div>

        </div>
      </div>
      <div className="mt-6 p-5 bg-white rounded-xl border border-stone-300">
        <span className="tracking-[0.25rem] text-xs font-medium text-[#A58D72] sm:text-sm">PRICE DETAILS</span>
        <h2 className="mb-5 font-medium text-base/tight sm:text-lg/tight">ご宿泊料金</h2>
        <div className="py-6 text-stone-500 border-t border-stone-300">
          <div className="flex items-center gap-2">
            <p>1名 1泊あたり</p>
            <p className="ml-auto flex-shrink-0">{formatNumber(room.price_per_night)}円</p>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <p>ご宿泊人数</p>
            <p className="ml-auto flex-shrink-0">{guests}名様</p>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <p>宿泊日数 / 客室数</p>
            <p className="ml-auto flex-shrink-0">{formatNumber(diffDays)}泊 / 1室</p>
          </div>
        </div>
        <div className="py-6 flex flex-col border-t border-[#A58D72] sm:flex-row sm:items-end">
          <div>
            <span className="tracking-[0.1rem] text-xs text-[#A58D72] sm:text-sm">TOTAL AMOUNT</span>
            <h2 className="font-medium text-base/tight sm:text-lg">合計金額</h2>
          </div>
          <div className="ml-auto flex items-end">
            <p className="text-2xl/none sm:text-3xl/none">{formatNumber(totalAmount)}</p>
            <span className="inline-block ml-1 mb-[2px] text-base/none">円</span>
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
              {submitButton}
            </form>) : authButton
        }
        <Link href={`/booking/${roomSlug}?${bookingParams}`} className="flex items-center justify-center mt-4 rounded-md text-center py-3 text-stone-600 bg-white border border-stone-400">
          <ChevronLeft strokeWidth={1.25} className="mr-4" />
          <p>予約内容を変更</p>
        </Link>
      </div>
    </>
  );
}