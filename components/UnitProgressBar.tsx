"use client";

import { unitFrqStats, unitMcqStats, useProgress } from "@/lib/storage";
import type { Frq, Mcq } from "@/lib/types";

export default function UnitProgressBar({
  unit,
  mcqs,
  frqs,
  color,
}: {
  unit: number;
  mcqs: Mcq[];
  frqs: Frq[];
  color: string;
}) {
  const { progress, hydrated } = useProgress();
  const m = unitMcqStats(progress, unit, mcqs);
  const f = unitFrqStats(progress, unit, frqs);
  return (
    <div className="grid grid-cols-2 gap-4">
      <Stat
        label="MCQ score"
        value={hydrated ? `${m.correct} / ${m.total}` : `0 / ${m.total}`}
        sub={hydrated ? `${m.answered} attempted` : "—"}
        color={color}
      />
      <Stat
        label="FRQ checked"
        value={hydrated ? `${f.got + f.partial} / ${f.total}` : `0 / ${f.total}`}
        sub={
          hydrated
            ? `${f.got} got · ${f.partial} part · ${f.missed} miss`
            : "—"
        }
        color={color}
      />
    </div>
  );
}

function Stat({
  label,
  value,
  sub,
  color,
}: {
  label: string;
  value: string;
  sub: string;
  color: string;
}) {
  return (
    <div className="paper-card p-4">
      <div className="eyebrow mb-1">{label}</div>
      <div
        className="font-display text-[28px] leading-none"
        style={{ color }}
      >
        {value}
      </div>
      <div className="mt-1 font-mono text-[11px] text-[color:var(--color-ink-soft)]">
        {sub}
      </div>
    </div>
  );
}
