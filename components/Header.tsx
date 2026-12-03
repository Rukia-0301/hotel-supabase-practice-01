'use client';

import Link from "next/link";
import { UserRound, UserRoundPlus, House, LogIn, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import styles from './Header.module.css';
import { createClient } from "@/lib/supabase/client";

export function Header() {
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);

  return (
    <header className="fixed flex items-center w-full backdrop-blur-md bg-white/50 pl-4 pr-2 shadow-sm shadow-gray-700/50">
      <Link href='/' className="text-gray-700 font-bold text-lg/[48px] sm:text-xl/[55px]">HOTEL MagicaL</Link>
      <div className={`ml-auto relative select-none ${isAccountMenuOpen ? `${styles.accountOpen}` : ''}`}>
        <button type="button" onClick={() => setIsAccountMenuOpen((prev) => !prev)} aria-label="アカウントメニュー" className="flex gap-1 p-1">
          <UserRound />
          <span className={`${styles.menuRotate} font-bold`}>&gt;</span>
        </button>
        <div className={`${styles.accountMenu} absolute right-0 top-[50px] flex flex-col rounded-md w-48 border border-stone-300 bg-stone-100 text-stone-600 sm:top-[55px]`}>
          <AccountMenus />
        </div>
      </div>
    </header>
  );
}

function AccountMenus() {
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [fullName, setFullName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const getUser = async () => {
      try {
        const supabase = createClient();
        const { data: userData, error: userDataError } = await supabase.auth.getClaims();
        if (userDataError) {
          if (userDataError.name === 'AuthSessionMissingError') {
            return;
          }
          throw userDataError;
        }
        if (!userData) {
          return;
        }
        const id = userData.claims.sub;
        if (!id) {
          return;
        }
        setUserId(id);

        const { data: userMetaData, error: userMetaDataError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', id)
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
  }, []);

  return (
    <>
      <div className="border-b border-stone-300">
        {isLoading ?
          <p className="p-3 text-center text-xs text-stone-400">読み込み中...</p> : errorMessage ?
            <p className="p-3 text-red-400">{errorMessage}</p> : userId && fullName &&
            <div className="px-5 py-3">
              <span className="text-xs text-stone-400">ログイン中</span>
              <p className="font-bold">{fullName}<span className="ml-3">様</span></p>
            </div>
        }
      </div>
      {userId ?
        <button className="flex items-center gap-2 font-bold text-left p-3 border-b border-stone-300 hover:bg-stone-200">
          <House />
          マイページ
        </button> :
        <button className="flex items-center gap-2 font-bold text-left p-3 border-b border-stone-300 hover:bg-stone-200">
          <LogIn />
          ログイン
        </button>
      }
      {userId ?
      <button className="flex items-center gap-2 font-bold text-left p-3 hover:bg-stone-200">
        <LogOut />
        ログアウト
      </button> :
      <button className="flex items-center gap-2 font-bold text-left p-3 hover:bg-stone-200">
        <UserRoundPlus />
        新規会員登録
      </button>
    }
      
    </>
  );
}