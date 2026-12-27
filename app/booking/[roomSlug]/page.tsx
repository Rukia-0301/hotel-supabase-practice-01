import { Suspense } from "react";
import RoomPage from "./components/RoomPage";
import { createClient } from "@/lib/supabase/server";
import BookingAvailabilityCheck from "./components/BookingAvailabilityCheck";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

type BookingParams = {
  params: Promise<{ roomSlug: string }>;
  searchParams: Promise<{
    checkIn?: string;
    checkOut?: string;
    guests?: string;
  }>;
}

export default async function BookingPage({ params, searchParams }: BookingParams) {

  return (
    <main className="flex-1 flex">
      <div className="flex flex-col max-w-xl w-11/12 mx-auto pt-14 pb-10 sm:pt-16">
        <Suspense fallback={<p className="flex-1 flex justify-center items-center">読み込み中...</p>}>
          <RoomData params={params} searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  )
}

async function RoomData({ params, searchParams }: BookingParams) {
  const { roomSlug } = await params;
  const { checkIn = '', checkOut = '', guests = '1' } = await searchParams;

  const supabase = await createClient();

  const { data: room, error: roomError } = await supabase
    .from('01__room_types')
    .select('*')
    .eq('slug', roomSlug)
    .single()
    ;

  if (roomError) {
    console.log(roomError);
    return <p className="text-center my-auto">客室情報の取得に失敗しました。</p>
  }

  if (!room) {
    notFound();
  }

  return (
    <>
      <RoomPage key={`${room.slug}-${checkIn}-${checkOut}-${guests}`} room={room} checkIn={checkIn} checkOut={checkOut} guests={guests} />
      <BookingAvailabilityCheck
        roomSlug={room.slug}
        checkIn={checkIn}
        checkOut={checkOut}
        guests={Number(guests)}
      />
      <Link href={`/?checkIn=${checkIn}&checkOut${checkOut}&guests=${guests}`} className="flex justify-center items-center mt-6 py-3 rounded-md text-stone-600 border border-stone-400 bg-white">
        <ChevronLeft strokeWidth={1.25} className="mr-4" />
        <p>客室一覧に戻る</p>
      </Link>
    </>
  );
}