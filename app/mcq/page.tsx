import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import McqDrill from "./McqDrill";

export default function McqPage() {
  return (
    <>
      <Navbar />
      <main className="px-6 pb-32">
        <Suspense fallback={<DrillSkeleton />}>
          <McqDrill />
        </Suspense>
      </main>
    </>
  );
}

function DrillSkeleton() {
  return (
    <section className="max-w-[760px] mx-auto pt-16">
      <div className="caption">Loading drill…</div>
    </section>
  );
}
