'use client';
import { useState, type SubmitEvent } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function SignupPage() {

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setConfirmShowPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSignUp = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');
    if (!password || !confirmPassword) {
      setErrorMessage('パスワードを入力してください');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage('パスワードが一致していません');
      return;
    }
    if (password.length <= 8) {
      setErrorMessage('パスワードは8文字以上で入力してください');
      return;
    }
    if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) {
      setErrorMessage('パスワードには英字と数字の両方を含めてください');
      return;
    }

    const formData = new FormData(e.currentTarget);
    const firstName = String(formData.get('firstName'));
  };

  return (
    <>
      <h1 className="pl-3 mt-4 font-bold text-lg border-l-4 border-gray-700">新規会員登録</h1>
      <p className="mt-2 text-gray-500">アカウントを作成することでホテルの予約ができるようになります</p>

      <form onSubmit={handleSignUp} className="mt-8">
        <div className="flex gap-2">
          <label className="flex flex-col w-full">
            <span className="flex">姓<span className="ml-1 text-red-500 text-xs">*必須</span></span>
            <input type="text" name="lastName" required placeholder="山田" className="w-full py-1 px-2 rounded-md border border-gray-300" />
          </label>
          <label className="flex flex-col w-full">
            <span className="flex">名<span className="ml-1 text-red-500 text-xs">*必須</span></span>
            <input type="text" name="firstName" required placeholder="太郎" className="w-full py-1 px-2 rounded-md border border-gray-300" />
          </label>
        </div>
        <div className="flex gap-2 mt-4">
          <label className="flex flex-col w-full">
            <span className="flex">セイ<span className="ml-1 text-red-500 text-xs">*必須</span></span>
            <input type="text" name="lastNameKana" required placeholder="ヤマダ" className="w-full py-1 px-2 rounded-md border border-gray-300" />
          </label>
          <label className="flex flex-col w-full">
            <span className="flex">メイ<span className="ml-1 text-red-500 text-xs">*必須</span></span>
            <input type="text" name="firstNameKana" required placeholder="タロウ" className="w-full py-1 px-2 rounded-md border border-gray-300" />
          </label>
        </div>
        <label className="mt-10 flex flex-col w-full">
          <span className="flex">メールアドレス<span className="ml-1 text-red-500 text-xs">*必須</span></span>
          <input type="email" name="email" required placeholder="example@email.com" className="w-full py-1 px-2 rounded-md border border-gray-300" />
        </label>
        <div className="mt-4 flex flex-col w-full">
          <label htmlFor="password">
            パスワード
            <span className="ml-1 text-red-500 text-xs">
              *必須
            </span>
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              name="password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              placeholder="パスワードを入力"
              minLength={8}
              required
              className="w-full py-1 pl-2 pr-10 rounded-md border border-gray-300"
            />
            <button
              type="button"
              aria-label={showPassword ? 'パスワードを隠す' : 'パスワードを表示する'}
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute top-1/2 -translate-y-1/2 right-2"
            >
              {showPassword
                ? <Eye className="text-gray-500" />
                : <EyeOff className="text-gray-500" />}
            </button>
          </div>

          <p className="text-gray-500">
            ※8文字以上の英数字で入力してください
          </p>
        </div>
        <div className="mt-4 flex flex-col w-full">
          <label htmlFor="confirm-password">
            <span className="flex">パスワード（確認用）<span className="ml-1 text-red-500 text-xs">*必須</span></span>
          </label>
          <div className="relative">
            <input
              id="confirm-password"
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              onChange={(e) => setConfirmPassword(e.target.value)}
              value={confirmPassword}
              required
              placeholder="パスワードを再入力"
              minLength={8}
              className="w-full py-1 pl-2 pr-10 rounded-md border border-gray-300"
            />
            <button type="button" onClick={() => { setConfirmShowPassword((prev) => !prev) }} className="absolute top-1/2 -translate-y-1/2 right-2" >
              {showConfirmPassword ? <Eye className="text-gray-500" /> : <EyeOff className="text-gray-500" />}
            </button>
          </div>
        </div>

        <div className="mt-12">
          {errorMessage && <p className="mb-1 text-red-500">※{errorMessage}</p>}
          <button className="w-full p-3 text-white border border-gray-700 bg-gray-700 transition duration-300 hover:bg-white hover:text-gray-700">アカウントを作成</button>
        </div>
      </form>

      <p className="mt-4 text-center">すでにアカウントをお持ちの方はログイン</p>
    </>
  );
}