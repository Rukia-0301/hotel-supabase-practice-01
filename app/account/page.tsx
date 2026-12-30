import { Suspense } from "react";
import { AccountInfo } from "./components/AccountInfo";
import { Bookings } from "@/app/account/components/Bookings";

export default async function Account() {
  return (
    <main className="flex-1 flex bg-[#F6F3EF]">
      <div className="flex flex-col max-w-xl w-11/12 mx-auto pt-14 pb-10 sm:pt-16">
        <span className="mt-4 tracking-[0.2rem] font-medium text-xs text-[#A58D72] sm:text-sm">MY RESERVATIONS</span>
        <h1 className="mt-1 font-medium text-xl sm:text-2xl">ご予約一覧</h1>

        <Suspense fallback={<p className="my-64 text-center">予約情報を取得中です...</p>}>
          <Bookings />
        </Suspense>
        <span className="mt-12 tracking-[0.2rem] font-medium text-xs text-[#A58D72] sm:text-sm">GUEST PROFILE</span>
        <h2 className="mt-1 font-medium text-xl sm:text-2xl">お客様情報</h2>
        <div className="mt-4">
          <Suspense fallback={<p className="my-4 text-center">アカウント情報を取得中です...</p>}>
            <AccountInfo />
          </Suspense>
        </div>
      </div>
    </main>
  );
}