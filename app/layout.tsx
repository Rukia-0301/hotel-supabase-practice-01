import "./globals.css";
import { Noto_Sans_JP } from "next/font/google"
import { Header } from "@/components/Header";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-jp",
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
      <body className={`${notoSansJP.variable} tracking-wide min-h-screen flex flex-col bg-[#F6F3EF]`}>
        <Header />
        <main className="flex-1 flex-col main max-w-xl w-11/12 mx-auto mt-14 mb-10 flex sm:mt-16">
          {children}
        </main>
        <footer className="bg-[#40372F] py-2">
          <small className="block text-white text-center text-xs">&copy; HoTel MagicaL 2026</small>
        </footer>
      </body>
    </html>
  );
}