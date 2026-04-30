"use client";

import { useProgress } from "@/lib/storage";

export default function UnitBadge({ unitId }: { unitId: number }) {
  const { progress, hydrated } = useProgress();
  if (!hydrated) return null;
  const u = progress.units[unitId];
  if (!u?.bossPassed) return null;
  return (
    <span
      className="font-display text-[10px] px-2 py-0.5 inline-flex items-center gap-1"
      style={{
        background: "var(--color-lime)",
        color: "var(--color-ink)",
        border: "2px solid var(--color-ink)",
        borderRadius: 9999,
        boxShadow: "2px 2px 0 0 var(--color-ink)",
        transform: "rotate(-4deg)",
        letterSpacing: "0.08em",
      }}
      title="Boss defeated"
    >
      ★ BOSS
    </span>
  );
}
