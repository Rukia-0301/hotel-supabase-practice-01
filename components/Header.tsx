'use client';

import Link from "next/link";
import { UserRound, UserRoundPlus, House, LogIn, LogOut, CircleCheck, ChevronDown } from "lucide-react";
import { useState, useEffect, Suspense } from "react";
import styles from './Header.module.css';
import { createClient } from "@/lib/supabase/client";
import { createPortal } from "react-dom";
import { useRouter, usePathname } from "next/navigation";

export function Header() {
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);

  return (
    <header className="fixed z-10 flex items-center w-full backdrop-blur-md bg-white/50 pl-4 pr-2 shadow-sm shadow-gray-700/50">
      <Link href='/' className="text-stone-700 font-bold text-lg/[48px] sm:text-xl/[55px]">HOTEL MagicaL</Link>
      <div className={`ml-auto relative select-none ${isAccountMenuOpen ? `${styles.accountOpen}` : ''}`}>
        <button type="button" onClick={() => setIsAccountMenuOpen((prev) => !prev)} aria-label="アカウントメニュー" className="flex items-center gap-[2px] p-1">
          <UserRound />
          <ChevronDown size={20} className={`${styles.menuRotate}`} />
        </button>
        <div className={`${styles.accountMenu} absolute right-0 top-[50px] flex flex-col rounded-md overflow-hidden w-48 border border-stone-300 bg-stone-50 text-stone-600 sm:top-[55px] sm:w-60`}>
          <Suspense>
            <AccountMenus onClose={() => setIsAccountMenuOpen(false)} />
          </Suspense>
        </div>
      </div>
    </header>
  );
}

type AccountMenusProps = {
  onClose: () => void;
};


function AccountMenus({onClose}: AccountMenusProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState<string | null | undefined>(undefined);
  const [fullName, setFullName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isLogoutSuccessModalOpen, setIsLogoutSuccessModalOpen] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const supabase = createClient();
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      setUserId(session?.user.id ?? null);
    });

    return () => {
      data.subscription.unsubscribe();
    }
  }, []);

  useEffect(() => {
    setFullName('');
    setErrorMessage('');
    if (userId === undefined) {
      return;
    }
    if (userId === null) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    const getUser = async () => {
      try {
        const supabase = createClient();

        const { data: userMetaData, error: userMetaDataError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', userId)
          .single()
          ;
        if (userMetaDataError) {
          throw userMetaDataError;
        }
        if (!userMetaData) {
          throw new Error('プロフィールが存在しません');
        }
        setFullName(`${userMetaData.last_name} ${userMetaData.first_name}`);
      } catch (error) {
        console.error(error);
        setErrorMessage('アカウント情報を取得できませんでした');
      } finally {
        setIsLoading(false);
      }
    };

    getUser();
  }, [userId]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (e.target === e.currentTarget) {
      setIsLogoutModalOpen(false);
      setIsLogoutSuccessModalOpen(false);
    }
  };

  const handleLoginClick = () => {
    const redirectTo = pathname + window.location.search;
    const params = new URLSearchParams({
      next: redirectTo
    });

    onClose();
    router.push(`/login?${params.toString()}`);
  };

  const handleLogout = async () => {
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signOut({
        scope: 'local' //現在のセッションのみログアウト
      });
      if (error) {
        throw error;
      }
      setIsLogoutModalOpen(false);
      onClose();
      setIsLogoutSuccessModalOpen(true);
      router.replace('/');

    } catch (error) {
      console.error(error);
      alert('ログアウト処理中にエラーが発生しました。');
    }
  };

  return (
    <>
      <div className="border-b border-stone-300">
        {isLoading ?
          <p className="p-3 text-center text-xs text-stone-400">読み込み中...</p> : errorMessage ?
            <p className="p-3 text-red-400">{errorMessage}</p> : !userId ?
              <p className="p-3 text-sm text-stone-400">ログイン または 新規会員登録をしてください</p> : !fullName ?
                <p className="p-3 text-sm text-stone-400">表示できるプロフィール情報がありません</p> :
                <div className="px-5 py-3">
                  <span className="text-xs text-stone-400">ログイン中</span>
                  <p className="font-bold">{fullName}<span className="ml-3">様</span></p>
                </div>
        }
      </div>
      {userId ?
        <Link href={`/account`} onClick={onClose} className="flex items-center gap-2 font-medium text-left p-3 border-b border-gray-300 hover:bg-stone-200">
          <House />
          マイページ
        </Link> :
        <button onClick={handleLoginClick} className="flex items-center gap-2 font-medium text-left p-3 border-b border-gray-300 hover:bg-stone-200">
          <LogIn />
          ログイン
        </button>
      }
      {userId ?
        <button onClick={() => { setIsLogoutModalOpen(true) }} className="flex items-center gap-2 font-medium text-left p-3 text-orange-700 hover:bg-stone-200">
          <LogOut />
          ログアウト
        </button> :
        <Link href={`/signup`} onClick={onClose} className="flex items-center gap-2 font-medium text-left p-3 hover:bg-stone-200">
          <UserRoundPlus />
          新規会員登録
        </Link>
      }

      {isLogoutModalOpen && createPortal(
        <div onClick={handleBackdropClick} className="fixed z-50 inset-0 flex items-center justify-center bg-stone-950/40 cursor-pointer">
          <div className="flex flex-col rounded-md mx-4 max-w-md overflow-hidden bg-white cursor-auto">
            <div className="p-10 my-auto text-center">
              <p className=" font-bold">ログアウトしますか？</p>
              <p className="text-xs mt-1 text-stone-500 sm:text-sm">ログアウトしても予約がキャンセルされることはありません</p>
            </div>
            <div className="flex justify-around border-t border-stone-200">
              <button onClick={() => { setIsLogoutModalOpen(false) }} className="w-full py-4 border-r border-gray-200 transition duration-300 hover:bg-stone-200">キャンセル</button>
              <button onClick={handleLogout} className="w-full py-4 text-red-600 transition duration-300 hover:bg-stone-200">ログアウト</button>
            </div>
          </div>
        </div>, document.body)
      }
      {isLogoutSuccessModalOpen && pathname === '/' && createPortal(
        <div onClick={handleBackdropClick} className="fixed z-50 inset-0 flex items-center justify-center bg-stone-950/40 cursor-pointer">
          <div className="flex flex-col rounded-md mx-4 max-w-md overflow-hidden bg-white cursor-auto">
            <div className="p-10 my-auto text-center">
              <CircleCheck size={40} color="green" className="mx-auto" />
              <p className="mt-2 font-bold">ログアウトしました</p>
              <p className="text-xs mt-1 text-stone-500 sm:text-sm">いつでも再ログインすることができます</p>
            </div>
            <div className="flex justify-around border-t border-stone-200">
              <button onClick={() => { setIsLogoutSuccessModalOpen(false) }} className="w-full py-4 border-r border-gray-200 transition duration-300 hover:bg-stone-200">閉じる</button>
            </div>
          </div>
        </div>, document.body)
      }
    </>
  );
}