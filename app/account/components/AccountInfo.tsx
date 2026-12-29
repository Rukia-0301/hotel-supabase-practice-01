import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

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
      <div className="p-4 rounded-lg border border-stone-300">
        <div className="flex flex-col pb-4 border-b border-stone-300 sm:flex-row sm:items-center sm:gap-4">
          <p className="text-xs text-stone-500 sm:text-sm">お名前</p>
          <p className="mt-1 sm:mt-0">{userProfileData.last_name} {userProfileData.first_name}</p>
        </div>
        <div className="pt-4 sm:flex sm:items-center sm:gap-4">
          <p className="text-xs text-stone-500 sm:text-sm">メールアドレス</p>
          <p className="mt-1 overflow-auto scrollbar-hidden sm:mt-0">{userProfileData.email}</p>
        </div>
      </div>
      <Link href={`/`} className="mt-4 block px-3 py-[14px] rounded-lg text-center bg-neutral-800 text-white sm:px-4">アカウント情報を変更</Link>
    </>
  );
}