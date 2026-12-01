import "./globals.css";
import { Noto_Sans_JP } from "next/font/google";
import { Header } from "@/components/Header";

const notoSansJP = Noto_Sans_JP({
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

export const metadata = {
  title: "HOTEL MagicaL",
  description: "ホテル予約サイト",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className="overflow-y-scroll">
      <body className={`${notoSansJP.variable} min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-1 flex-col main max-w-xl w-11/12 mx-auto pt-6 mt-14 mb-10 flex">
          {children}
        </main>
        <footer className="bg-[#223670] py-2">
          <small className="block text-white text-center text-xs">&copy; HoTel MagicaL 2026</small>
        </footer>
      </body>
    </html>
  );
}