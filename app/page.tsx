import { Suspense } from "react";
import { RoomList } from "./components/RoomList";
import { DateSearch } from "./components/DateSearch";

type HotelPageProps = {
  searchParams: Promise<{
    checkIn?: string;
    checkOut?: string;
    guests?: string;
  }>
}

export default function HotelPage({ searchParams }: HotelPageProps) {

  return (
    <main className="flex-1 flex bg-[#F6F3EF]">
      <div className="flex flex-col max-w-xl w-11/12 mx-auto pt-14 pb-10 sm:pt-16">
        <div className="pt-3 sm:pt-6">
          <Suspense>
            <SelectedDateSearch searchParams={searchParams} />
          </Suspense>
        </div>
        <div className="my-4">
          <span className="mt-4 tracking-[0.25rem] font-medium text-xs text-[#A58D72] sm:text-sm">ROOM LIST</span>
          <h1 className="text-lg font-medium leading-tight sm:text-xl">客室一覧</h1>
        </div>
        <Suspense fallback={<p className="flex-1 flex justify-center items-center">客室を検索中...</p>}>
          <FilterdRoomList searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

async function SelectedDateSearch({ searchParams }: HotelPageProps) {
  const { checkIn, checkOut, guests } = await searchParams;
  return (
    <DateSearch key={`${checkIn}-${checkOut}-${guests}`} initialCheckIn={checkIn} initialCheckOut={checkOut} initialGuests={guests} />
  );
}

async function FilterdRoomList({ searchParams }: HotelPageProps) {
  const { checkIn, checkOut, guests } = await searchParams;
  return (
    <RoomList key={`${checkIn}-${checkOut}-${guests}`} checkIn={checkIn} checkOut={checkOut} guests={guests} />
  );
}