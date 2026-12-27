import { BookingData } from "@/app/components/BookingData";
import { Suspense } from "react";
import Link from "next/link";
import { BookingDetailsButton } from "./components/BookingDetailsButton";

type BookingDetails = {
  params: Promise<{ bookingId: string }>
};

export default function BookingDetails({ params }: BookingDetails) {

  return (
    <main className="flex-1 flex">
      <div className="flex flex-col max-w-xl w-11/12 mx-auto pt-14 pb-10 sm:pt-16">
      <h1 className="pl-3 mt-4 font-bold text-lg border-l-4 border-stone-700">予約内容の詳細</h1>
      <Suspense fallback={<p className="mt-20 text-center">読み込み中...</p>}>
        <div className="m-4 py-4 border-b border-stone-300 sm:border-b-0 sm:mt-8">
          <BookingData params={params} />
        </div>
        <BookingDetailsButton params={params} />
      </Suspense>
      <Link href={`/account`} className="inline-block mx-auto px-2 py-1 mt-8 text-center border-b border-gray-700">マイページに戻る</Link>
      </div>
    </main>
  );
}