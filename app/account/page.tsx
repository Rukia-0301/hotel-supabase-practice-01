import { Suspense } from "react";
import { BookingList } from "./components/BookingList";
import { BookingHistory } from "./components/BookingHistory";
import { AccountInfo } from "./components/AccountInfo";

export default function Account() {
  return (
    <>
      <h1 className="mt-3 font-bold text-lg sm:mt-6 sm:text-xl">マイページ</h1>
      <p className="mt-1 text-sm text-gray-500">ご予約の確認 ・ 管理</p>

      <h2 className="mt-8 font-medium">ご予約一覧</h2>
      <div className="mx-2 mt-2">
        <Suspense fallback={<p className="my-4 text-center">予約情報を確認中です...</p>}>
          <BookingList />
        </Suspense>
      </div>

      <h2 className="mt-8 font-medium">過去のご予約</h2>
      <div className="mx-2 mt-2">
        <Suspense fallback={<p className="my-4 text-center">予約情報を確認中です...</p>}>
          <BookingHistory />
        </Suspense>
      </div>

      <h2 className="mt-10 text-lg font-bold sm:text-xl">アカウント情報</h2>
      <p className="mt-1 text-sm text-gray-500">登録者情報の確認 ・ 変更</p>
      <div className="mx-2 mt-4">
      <Suspense fallback={<p className="my-4 text-center">アカウント情報を取得中です...</p>}>
        <AccountInfo />
      </Suspense>
      </div>
    </>
  );
}