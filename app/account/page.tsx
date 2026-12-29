import { Suspense } from "react";
import { AccountInfo } from "./components/AccountInfo";
import {Bookings} from "@/app/account/components/Bookings";

export default async function Account() {
  return (
    <main className="flex-1 flex bg-[#F6F3EF]">
      <div className="flex flex-col max-w-xl w-11/12 mx-auto pt-14 pb-10 sm:pt-16">
      <h1 className="mt-3 font-bold text-lg sm:mt-6 sm:text-xl">マイページ</h1>
      <p className="mt-1 text-sm text-stone-500">ご予約の確認 ・ 管理</p>

      <Suspense fallback={<p className="my-64 text-center">予約情報を取得中です...</p>}>
        <Bookings />
      </Suspense>
      <h2 className="mt-10 text-lg font-bold sm:text-xl">アカウント情報</h2>
      <p className="mt-1 text-sm text-stone-500">登録者情報の確認 ・ 変更</p>
      <div className="mt-4">
      <Suspense fallback={<p className="my-4 text-center">アカウント情報を取得中です...</p>}>
        <AccountInfo />
      </Suspense>
      </div>
      </div>
    </main>
  );
}