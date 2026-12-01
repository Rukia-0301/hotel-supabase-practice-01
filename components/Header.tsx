'use client';

import Link from "next/link";
import { UserRound, CircleUserRound, UserRoundPlus, LogIn, LogOut } from "lucide-react";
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
  useEffect(() => {
    const getUser = async () => {
      const supabase = await createClient();
      const {data: userData, error: userDataError} = await supabase.auth.getClaims();
      if (!userData || userDataError) {
        return;
      }
      const userId = userData.claims.sub;

      const {data: userMetaData, error: userMetaDataError} = await supabase
        .from('profiles')
        .select('*')
      ;
    };
  }, []);
  return (
    <>
      <button className="flex items-center gap-2 font-bold text-left p-3 border-b border-stone-300 hover:bg-stone-200">
        <LogIn />
        ログイン
      </button>
      <button className="flex items-center gap-2 font-bold text-left p-3 hover:bg-stone-200">
        <UserRoundPlus />
        新規会員登録
      </button>
    </>
  );
}