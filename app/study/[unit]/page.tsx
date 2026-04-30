import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import StudyDeck from "./StudyDeck";
import unitsData from "@/data/units.json";
import { flashcardsForUnit } from "@/data/flashcards";
import type { Unit } from "@/lib/types";

const units = unitsData as Unit[];

export function generateStaticParams() {
  return units.map((u) => ({ unit: String(u.id) }));
}

export default async function StudyPage({
  params,
}: {
  params: Promise<{ unit: string }>;
}) {
  const { unit: unitId } = await params;
  const unit = units.find((u) => String(u.id) === unitId);
  if (!unit) notFound();
  const cards = flashcardsForUnit(unit.id);
  return (
    <>
      <Navbar />
      <main className="px-5 pb-32">
        <StudyDeck unit={unit} cards={cards} />
      </main>
    </>
  );
}
