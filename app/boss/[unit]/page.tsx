import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import BossFight from "./BossFight";
import unitsData from "@/data/units.json";
import { mcqsForUnit } from "@/data/questions";
import type { Unit } from "@/lib/types";

const units = unitsData as Unit[];

export function generateStaticParams() {
  return units.map((u) => ({ unit: String(u.id) }));
}

export default async function BossPage({
  params,
}: {
  params: Promise<{ unit: string }>;
}) {
  const { unit: unitId } = await params;
  const unit = units.find((u) => String(u.id) === unitId);
  if (!unit) notFound();
  const mcqs = mcqsForUnit(unit.id);

  return (
    <>
      <Navbar />
      <main className="px-6 pb-32">
        <BossFight unit={unit} mcqs={mcqs} />
      </main>
    </>
  );
}
