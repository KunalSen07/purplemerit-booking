import { Suspense } from "react";
import { BookingsScreen } from "@/features/bookings/BookingsScreen";

/** Demo switches: ?call=soon|live, ?intro and ?tabs */
async function Screen({ searchParams }: { searchParams: PageProps<"/bookings">["searchParams"] }) {
  const { call, intro, tabs } = await searchParams;
  return <BookingsScreen call={call === "soon" || call === "live" ? call : "later"} intro={intro !== undefined} tabs={tabs !== undefined} />;
}

export default function Page({ searchParams }: PageProps<"/bookings">) {
  return (
    <Suspense>
      <Screen searchParams={searchParams} />
    </Suspense>
  );
}
