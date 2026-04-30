import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import UnitStepper from "@/components/UnitStepper";
import unitsData from "@/data/units.json";
import { mcqsForUnit } from "@/data/questions";
import type { Unit } from "@/lib/types";

const units = unitsData as Unit[];

export function generateStaticParams() {
  return units.map((u) => ({ id: String(u.id) }));
}

export default async function UnitPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const unit = units.find((u) => String(u.id) === id);
  if (!unit) notFound();

  const mcqs = mcqsForUnit(unit.id);
  const prevUnit = units.find((u) => u.id === unit.id - 1);
  const nextUnit = units.find((u) => u.id === unit.id + 1);
  const accent = unit.color;
  const tint = accent + "18";

  return (
    <>
      <Navbar />
      <main className="px-5 pb-32">
        {/* Hero */}
        <section
          className="relative overflow-hidden"
          style={{
            background: tint,
            borderBottom: "2px solid var(--color-ink)",
          }}
        >
          <div className="max-w-[1100px] mx-auto py-12 md:py-14">
            <Link
              href="/"
              className="font-mono text-[12px] uppercase tracking-[0.16em] hover:underline inline-block mb-6"
            >
              ← BACK TO ALL UNITS
            </Link>
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <span
                className="font-display text-[14px] inline-flex items-center justify-center px-2.5 py-1 border-2"
                style={{
                  background: accent,
                  color: "#fffaf0",
                  borderColor: "var(--color-ink)",
                  boxShadow: "3px 3px 0 0 var(--color-ink)",
                }}
              >
                UNIT {unit.numeral}
              </span>
              <span className="sticker">{unit.weight} OF EXAM</span>
            </div>
            <h1 className="display-xl" style={{ color: accent }}>
              {unit.title}
            </h1>
            <p
              className="mt-3 serif-md italic"
              style={{ color: "var(--color-ink-soft)" }}
            >
              {unit.tagline}.
            </p>
          </div>
        </section>

        {/* Stepper */}
        <section className="max-w-[1100px] mx-auto pt-10">
          <UnitStepper unit={unit} />
        </section>

        {/* Topics + Question peek */}
        <section className="max-w-[1100px] mx-auto py-10 grid md:grid-cols-2 gap-5">
          <div
            className="paper-card p-6"
            style={{ background: "#fffaf0" }}
          >
            <div className="eyebrow mb-3">TOPICS COVERED</div>
            <ul className="space-y-2.5">
              {unit.topics.map((t) => (
                <li
                  key={t}
                  className="text-[14.5px] leading-[1.55] flex gap-2.5"
                >
                  <span
                    className="shrink-0 w-4 h-4 mt-1 inline-block"
                    style={{
                      border: "2px solid var(--color-ink)",
                      background: "transparent",
                    }}
                  />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="paper-card p-6"
            style={{ background: "#fffaf0" }}
          >
            <div className="eyebrow mb-3">QUESTION POOL</div>
            <div>
              {mcqs.length === 0 && (
                <div className="text-[13px] text-[color:var(--color-ink-soft)]">
                  No MCQs seeded for this unit yet.
                </div>
              )}
              <ol className="space-y-1">
                {mcqs.map((m, i) => (
                  <li key={m.id}>
                    <Link
                      href={`/mcq?unit=${unit.id}&start=${i}`}
                      className="flex items-center gap-3 py-2 hover:bg-[color:var(--color-mustard)]/40 transition-colors -mx-2 px-2"
                    >
                      <span
                        className="shrink-0 font-display text-[12px] w-7 h-7 flex items-center justify-center"
                        style={{
                          background: accent,
                          color: "#fffaf0",
                          border: "2px solid var(--color-ink)",
                        }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[13.5px] line-clamp-2 leading-[1.45] flex-1">
                        {m.prompt}
                      </span>
                      <span className="font-mono text-[12px] text-[color:var(--color-ink-mute)]">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Prev / Next */}
        <section className="max-w-[1100px] mx-auto pt-2 flex justify-between gap-3">
          {prevUnit ? (
            <Link href={`/unit/${prevUnit.id}`} className="btn-arcade btn-paper">
              ← UNIT {prevUnit.numeral}
            </Link>
          ) : (
            <span />
          )}
          {nextUnit ? (
            <Link href={`/unit/${nextUnit.id}`} className="btn-arcade btn-paper">
              UNIT {nextUnit.numeral} →
            </Link>
          ) : (
            <Link href="/exam" className="btn-arcade btn-pink">
              FINAL EXAM →
            </Link>
          )}
        </section>
      </main>
    </>
  );
}
