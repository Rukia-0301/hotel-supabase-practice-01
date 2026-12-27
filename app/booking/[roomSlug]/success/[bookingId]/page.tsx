import { Suspense } from "react";
import { BookingData } from "@/app/components/BookingData";
import Link from "next/link";

type InsertSuccessPage = {
  params: Promise<{ bookingId: string }>;
}

export default function InsertSuccessPage({ params }: InsertSuccessPage) {
  return (
    <main className="flex-1 flex">
      <div className="flex flex-col max-w-xl w-11/12 mx-auto pt-14 pb-10 sm:pt-16">
      <h1 className="pl-3 my-4 font-bold text-lg border-l-4 border-stone-700">予約を確定しました</h1>
      <p className="text-stone-500">予約内容の確認や変更 ・ キャンセルはあとからマイページでも行えます。</p>
      <Suspense fallback={<p className="mt-20 text-center">予約情報を読み込み中です...</p>}>
        <div className="mt-8 p-6 border border-stone-300 rounded-lg">
          <BookingData params={params} />
        </div>
        <Link href={`/account`} className="block w-full text-center mt-6 p-3 border border-neutral-800 bg-neutral-800 text-white">マイページへ</Link>
        <Link href={`/`} className="block w-full text-center mt-4 p-3 text-[#bf4d36] border border-[#bf4d36]">予約内容を変更 ・ キャンセル</Link>
      </Suspense>
      </div>
    </main>
  );
}