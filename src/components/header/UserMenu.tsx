"use client";

import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/features/auth/lib/firebase";
import Link from "next/link";
import { Button } from "../ui/button";

export const UserMenu = () => {
  const [user, loading, authError] = useAuthState(auth);

  if (loading) {
    return (
      <div
        className="h-[38px] w-[96px] rounded-[8px] border border-base bg-gray-200/60 animate-pulse"
        aria-hidden="true"
      />
    );
  }

  if (authError) {
    return (
      <Link
        href="/login"
        title="認証状態の取得に失敗しました。ログインをお試しください。"
        className="inline-flex items-center justify-center h-[38px] text-sm font-semibold leading-none px-4 py-3 md:px-5 border border-base
  rounded-[8px] hover:bg-base/5 hover:shadow-sm transition duration-200"
      >
        ログイン
      </Link>
    );
  }

  return (
    <div className="">
      {user ? (
        <Button
          onClick={() => auth.signOut()}
          type="button"
          className="inline-flex items-center justify-center h-[38px] text-sm font-semibold leading-none  px-4  py-3 md:px-5  border border-base rounded-[8px] hover:bg-base/5 hover:shadow-sm transition duration-200"
        >
          ログアウト
        </Button>
      ) : (
        <Link
          href="/login"
          className="inline-flex items-center justify-center h-[38px] text-sm font-semibold leading-none  px-4  py-3 md:px-5  border border-base rounded-[8px] hover:bg-base/5 hover:shadow-sm transition duration-200"
        >
          ログイン
        </Link>
      )}
    </div>
  );
};
