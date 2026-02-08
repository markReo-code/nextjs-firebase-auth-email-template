import Link from "next/link";

export const Header = () => {
  return (
    <header className="w-full bg-white shadow-md">
      <div className="w-full max-w-[1200px] mx-auto  flex items-center justify-between py-3 px-4 md:px-6">
        <div className="">
          <Link
            href="/"
            className="text-[20] font-bold inline-flex items-center justify-center leading-none"
          >
            ロゴダミー
          </Link>
        </div>
        <div className="">
          <Link
            href="/login"
            className="inline-flex items-center justify-center h-[38px] text-sm font-semibold leading-none  px-4  py-3 md:px-5  border border-base rounded-[8px] hover:bg-base/5 hover:shadow-sm transition duration-200"
          >
            ログイン
          </Link>
        </div>
      </div>
    </header>
  );
};
