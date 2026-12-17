import { Suspense } from "react";
import { Dashboard } from "@/features/dashboard/Dashboard";
import { HomeScreen } from "@/features/dashboard/HomeScreen";

/** The dashboard. `?call=soon|live` shows the call popups exactly as drawn in the design. */
async function Screen({ searchParams }: { searchParams: PageProps<"/home">["searchParams"] }) {
  const { call } = await searchParams;
  return call === "soon" || call === "live" ? <HomeScreen call={call} /> : <Dashboard />;
}

export default function Page({ searchParams }: PageProps<"/home">) {
  return (
    <Suspense>
      <Screen searchParams={searchParams} />
    </Suspense>
  );
}
