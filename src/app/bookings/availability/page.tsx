import { Suspense } from "react";
import { AvailabilityScreen } from "@/features/availability/AvailabilityScreen";

async function Screen({ searchParams }: { searchParams: PageProps<"/bookings/availability">["searchParams"] }) {
  const { tabs } = await searchParams;
  return <AvailabilityScreen tabs={tabs !== undefined} />;
}

export default function Page({ searchParams }: PageProps<"/bookings/availability">) {
  return (
    <Suspense>
      <Screen searchParams={searchParams} />
    </Suspense>
  );
}
