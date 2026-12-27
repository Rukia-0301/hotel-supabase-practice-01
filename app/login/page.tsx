'use client';
import { useState, type SubmitEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const handleLogin = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');
    const formData = new FormData(e.currentTarget);

    const email = String(formData.get('email') ?? '');
    const password = String(formData.get('password') ?? '');

    if (!email) {
      setErrorMessage('メールアドレスを入力してください');
      return;
    }
    if (!password) {
      setErrorMessage('パスワードを入力してください');
      return;
    }
    if (!/^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/.test(email)) {
      setErrorMessage('正しいメールアドレスを入力してください');
      return;
    }

    setIsLoading(true);

    try {
      const supabase = createClient();
      const {error} = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        if (error.code === 'invalid_credentials') {
          setErrorMessage('メールアドレス または パスワードが違います');
          return;
        }
        throw error;
      }
      const params = new URLSearchParams(window.location.search);
      const redirectTo = params.get('next') ?? '/';

      let destination = '/';
      try {
        const url = new URL(redirectTo, window.location.origin); //解析したいURLと基準となるURLを渡す
        if (url.origin === window.location.origin && !url.pathname.startsWith('//')) {
          destination = url.pathname + url.search + url.hash;
        }
      } catch {}

      router.replace(destination);

    } catch(error) {
      console.error(error);
      setErrorMessage('エラーが発生しました。もう一度お試しください');
    } finally{
      setIsLoading(false);
    }
  };

  return (
    <main className="flex-1 flex">
      <div className="flex flex-col max-w-xl w-11/12 mx-auto pt-14 pb-10 sm:pt-16">
      <div className="flex-1 flex flex-col justify-center items-stretch">
        <h1 className="font-bold text-lg sm:text-xl">ログイン</h1>
        <p className="mt-1 text-xs text-stone-500 sm:text-base">ご登録済みのメールアドレスとパスワードが必要です</p>

        <form onSubmit={handleLogin} noValidate className="mt-6">
          <label className="flex flex-col w-full">
            <span className="flex font-medium">メールアドレス</span>
            <input type="email" name="email" required placeholder="example@email.com" className="w-full py-2 px-3 rounded-md text-base border border-stone-300" />
          </label>
          <div className="mt-4 flex flex-col w-full">
            <label htmlFor="password" className="font-medium">
              パスワード
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="パスワードを入力"
                required
                className="w-full py-2 pl-3 pr-10 rounded-md text-base border border-stone-300"
              />
              <button
                type="button"
                aria-label={showPassword ? 'パスワードを隠す' : 'パスワードを表示する'}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute top-1/2 -translate-y-1/2 right-2"
              >
                {showPassword
                  ? <Eye className="text-stone-500" />
                  : <EyeOff className="text-stone-500" />}
              </button>
            </div>
          </div>
        <div className="mt-8">
          {errorMessage && <p className="mb-1 text-red-600">{errorMessage}</p>}
          <button type="submit" disabled={isLoading} className="w-full px-3 py-[14px] rounded-md bg-neutral-800 text-white sm:px-4 disabled:bg-neutral-400">
            {!isLoading ? 'ログイン' : '読み込み中...'}
          </button>
        </div>
        </form>

        <p className="mt-4 text-center text-xs sm:text-sm">アカウントをお持ちでない方はこちら</p>
        <Link href={`/signup`} className="mt-1 p-3 text-center text-[#bf4d36] border border-[#bf4d36]">新規会員登録</Link>
      </div>
      </div>
    </main>
  );
}