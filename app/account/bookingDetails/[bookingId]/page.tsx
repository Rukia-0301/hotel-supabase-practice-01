import { BookingData } from "@/app/components/BookingData";
import { Suspense } from "react";
import Link from "next/link";
import { BookingDetailsButton } from "./components/BookingDetailsButton";

type BookingDetails = {
  params: Promise<{ bookingId: string }>
};

export default function BookingDetails({ params }: BookingDetails) {

  return (
    <>
      <h1 className="pl-3 mt-4 font-bold text-lg border-l-4 border-gray-700">予約内容の詳細</h1>
      <p className="mt-3 text-gray-500">現在のご予約内容をご確認いただけます。変更・キャンセルをご希望の場合は、下記よりお手続きください。</p>
      <Suspense fallback={<p className="mt-20 text-center">読み込み中...</p>}>
        <div className="m-4 py-4 border-b border-gray-300 sm:border-b-0 sm:mt-8">
          <BookingData params={params} />
        </div>
        <BookingDetailsButton params={params} />
      </Suspense>
      <Link href={`/account`} className="inline-block mx-auto px-2 py-1 mt-8 text-center border-b border-gray-700">マイページに戻る</Link>
    </>
  );
}