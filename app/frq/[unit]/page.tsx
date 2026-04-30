import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import FrqRunner from "./FrqRunner";
import unitsData from "@/data/units.json";
import { frqsForUnit } from "@/data/questions";
import type { Unit } from "@/lib/types";

const units = unitsData as Unit[];

export function generateStaticParams() {
  return units.map((u) => ({ unit: String(u.id) }));
}

export default async function FrqPage({
  params,
}: {
  params: Promise<{ unit: string }>;
}) {
  const { unit: unitId } = await params;
  const unit = units.find((u) => String(u.id) === unitId);
  if (!unit) notFound();
  const frqs = frqsForUnit(unit.id);

  return (
    <>
      <Navbar />
      <main className="px-5 pb-32">
        <section className="max-w-[860px] mx-auto pt-12">
          <Link
            href={`/unit/${unit.id}`}
            className="font-mono text-[11px] uppercase tracking-[0.14em] hover:underline inline-block mb-5"
          >
            ← UNIT {unit.numeral}
          </Link>
          <div className="flex items-center gap-2 mb-3">
            <span
              className="font-display text-[12px] inline-flex items-center justify-center px-2.5 py-1"
              style={{
                background: unit.color,
                color: "#fffaf0",
                border: "2px solid var(--color-ink)",
              }}
            >
              FRQ
            </span>
            <span className="eyebrow">FREE RESPONSE · UNIT {unit.numeral}</span>
          </div>
          <h1 className="display-xl" style={{ color: unit.color }}>
            {unit.title}
          </h1>
          <p className="mt-3 max-w-[560px] text-[15px] text-[color:var(--color-ink-soft)] leading-[1.55]">
            Write a full response cold on the notebook page. Then reveal the
            grader's key and call it honestly.
          </p>
        </section>
        <section className="max-w-[860px] mx-auto pt-8">
          {frqs.length === 0 ? (
            <div className="paper-card p-6 text-[14px]" style={{ background: "#fffaf0" }}>
              No FRQs seeded for this unit yet.
            </div>
          ) : (
            <FrqRunner frqs={frqs} unitId={unit.id} accent={unit.color} />
          )}
        </section>
      </main>
    </>
  );
}
