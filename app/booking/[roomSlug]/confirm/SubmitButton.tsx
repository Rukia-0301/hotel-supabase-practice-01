'use client';
import { useFormStatus } from "react-dom";

export default function SubmitButton() {
  const {pending} = useFormStatus();

  return (
    <button
      type="submit"
      className="block w-full text-center py-[14px] rounded-md bg-[#59483B] text-white hover:bg-[#44362C] disabled:bg-neutral-400 disabled:border-neutral-400 disabled:text-white"
      disabled={pending}>
      {pending ? '予約処理中...' : '予約を確定'}
    </button>
  );
}