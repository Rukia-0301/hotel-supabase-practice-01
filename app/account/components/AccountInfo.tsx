import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { PenLine } from "lucide-react";

export async function AccountInfo() {
  const supabase = await createClient();
  const { data: userData, error: userDataError } = await supabase.auth.getClaims();
  if (!userData || userDataError) {
    console.error('データの取得に失敗しました');
    return <p className="my-4 text-center">データの取得に失敗しました</p>
  }
  const userId = userData.claims.sub;

  const { data: userProfileData, error: userProfileDataError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()
    ;
  if (!userProfileData || userProfileDataError) {
    console.error('アカウント情報の取得に失敗しました');
    return <p className="my-4 text-center">アカウント情報の取得に失敗しました</p>
  }

  return (
    <>
      <div className="p-5 rounded-xl border border-stone-300 bg-white">
        <div className="flex flex-col pb-5 border-b border-stone-300 sm:flex-row sm:items-center sm:gap-6">
          <p className="text-xs text-stone-500 sm:text-sm">お名前</p>
          <p className="mt-1 text-sm sm:mt-0">{userProfileData.last_name} {userProfileData.first_name}<span className="ml-4">様</span></p>
        </div>
        <div className="pt-5 sm:flex sm:items-center sm:gap-6">
          <p className="text-xs text-stone-500 sm:text-sm">メールアドレス</p>
          <p className="mt-1 overflow-auto scrollbar-hidden sm:mt-0">{userProfileData.email}</p>
        </div>
        <Link href={`/`} className="flex justify-center items-center gap-3 mt-5 px-3 py-[14px] rounded-lg text-xs bg-[#A58D72] text-white sm:px-4 sm:text-sm">
          <PenLine size={16} className="mt-[1px]" />
          <span>登録情報を変更する</span>
        </Link>
      </div>
    </>
  );
}