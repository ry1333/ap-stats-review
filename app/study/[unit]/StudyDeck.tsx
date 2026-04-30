"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { dueFlashcards, useProgress } from "@/lib/storage";
import type { Flashcard, Unit } from "@/lib/types";

const KIND_LABEL: Record<string, string> = {
  term: "TERM",
  formula: "FORMULA",
  conditions: "CONDITIONS",
  interpret: "INTERPRET",
  trap: "TRAP",
};

const KIND_COLOR: Record<string, string> = {
  term: "var(--color-cobalt)",
  formula: "var(--color-pink)",
  conditions: "var(--color-teal)",
  interpret: "var(--color-mustard)",
  trap: "var(--color-tomato)",
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function StudyDeck({
  unit,
  cards,
}: {
  unit: Unit;
  cards: Flashcard[];
}) {
  const { progress, hydrated, recordFlashcard } = useProgress();
  const [mode, setMode] = useState<"due" | "all">("due");
  const [started, setStarted] = useState(false);
  const [queue, setQueue] = useState<Flashcard[]>([]);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [tally, setTally] = useState({ knew: 0, again: 0 });
  const [done, setDone] = useState(false);

  const dueCount = useMemo(
    () => (hydrated ? dueFlashcards(progress, cards).length : cards.length),
    [progress, hydrated, cards],
  );
  const totalCount = cards.length;
  const seenCount = useMemo(() => {
    if (!hydrated) return 0;
    const u = progress.units[unit.id];
    if (!u?.flashcards) return 0;
    return cards.filter((c) => u.flashcards?.[c.id]).length;
  }, [progress, hydrated, cards, unit.id]);

  const masteredCount = useMemo(() => {
    if (!hydrated) return 0;
    const u = progress.units[unit.id];
    if (!u?.flashcards) return 0;
    return cards.filter((c) => (u.flashcards?.[c.id]?.stage ?? 0) >= 3).length;
  }, [progress, hydrated, cards, unit.id]);

  const accent = unit.color;

  function start(m: "due" | "all") {
    setMode(m);
    const pool = m === "due" ? dueFlashcards(progress, cards) : cards;
    setQueue(shuffle(pool));
    setIdx(0);
    setFlipped(false);
    setTally({ knew: 0, again: 0 });
    setStarted(true);
    setDone(false);
  }

  function knewIt() {
    const card = queue[idx];
    recordFlashcard(unit.id, card.id, true);
    setTally((t) => ({ ...t, knew: t.knew + 1 }));
    advance();
  }
  function showAgain() {
    const card = queue[idx];
    recordFlashcard(unit.id, card.id, false);
    setTally((t) => ({ ...t, again: t.again + 1 }));
    // re-queue at the back
    const newQueue = [...queue];
    newQueue.splice(idx, 1);
    newQueue.push(card);
    setQueue(newQueue);
    setFlipped(false);
    if (idx >= newQueue.length) setIdx(0);
  }
  function advance() {
    setFlipped(false);
    if (idx + 1 < queue.length) setIdx(idx + 1);
    else setDone(true);
  }

  if (cards.length === 0) {
    return (
      <section className="max-w-[760px] mx-auto pt-16">
        <div className="paper-card p-8" style={{ background: "#fffaf0" }}>
          <div className="eyebrow mb-2">DECK EMPTY</div>
          <p className="text-[15px]">No flashcards seeded for this unit yet.</p>
          <Link href={`/unit/${unit.id}`} className="btn-arcade btn-paper mt-5">
            ← BACK
          </Link>
        </div>
      </section>
    );
  }

  // Pre-start screen
  if (!started) {
    return (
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
              background: accent,
              color: "#fffaf0",
              border: "2px solid var(--color-ink)",
            }}
          >
            STUDY · UNIT {unit.numeral}
          </span>
          <span className="eyebrow">FLASHCARD DECK</span>
        </div>
        <h1 className="display-xl" style={{ color: accent }}>
          {unit.title}
        </h1>
        <p className="mt-3 max-w-[560px] text-[15px] text-[color:var(--color-ink-soft)] leading-[1.55]">
          Flip cards on terms, formulas, conditions, and traps. "Knew it" graduates
          a card up the spaced-repetition ladder. "Show again" sends it back
          tomorrow.
        </p>

        <div className="mt-6 grid sm:grid-cols-3 gap-4">
          <Tile label="DUE NOW" value={String(dueCount)} bg="var(--color-tomato)" fg="#fffaf0" />
          <Tile label="SEEN" value={`${seenCount} / ${totalCount}`} bg="#fffaf0" fg="var(--color-ink)" />
          <Tile
            label="MASTERED"
            value={`${masteredCount} / ${totalCount}`}
            bg="var(--color-lime)"
            fg="var(--color-ink)"
          />
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <button
            onClick={() => start("due")}
            disabled={dueCount === 0}
            className="btn-arcade btn-pink"
          >
            ▶ STUDY {dueCount} DUE
          </button>
          <button
            onClick={() => start("all")}
            className="btn-arcade btn-paper"
          >
            STUDY ALL {totalCount}
          </button>
        </div>
      </section>
    );
  }

  if (done || queue.length === 0) {
    return (
      <section className="max-w-[760px] mx-auto pt-16">
        <div
          className="paper-card p-10 text-center"
          style={{ background: "var(--color-lime)" }}
        >
          <div className="eyebrow mb-3">DECK COMPLETE</div>
          <div className="display-xl">★ NICE.</div>
          <div className="mt-4 font-display text-[24px]">
            knew it: {tally.knew} · again: {tally.again}
          </div>
          <p className="mt-3 max-w-[420px] mx-auto text-[14px]">
            Cards you "knew" come back at +1, +3, +7, +21 days. Cards you missed
            come back tomorrow.
          </p>
          <div className="mt-6 flex gap-3 justify-center">
            <button
              onClick={() => {
                setStarted(false);
                setDone(false);
              }}
              className="btn-arcade btn-pink"
            >
              ← DECK MENU
            </button>
            <Link href={`/unit/${unit.id}`} className="btn-arcade btn-paper">
              UNIT {unit.numeral}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  // Study mode
  const card = queue[idx];
  const kindColor = KIND_COLOR[card.kind] ?? "var(--color-cobalt)";

  return (
    <section className="max-w-[820px] mx-auto pt-10">
      <div className="flex items-center justify-between mb-5">
        <button
          onClick={() => setStarted(false)}
          className="font-mono text-[11px] uppercase tracking-[0.14em] hover:underline"
        >
          ← DECK MENU
        </button>
        <span className="lcd text-[14px]" style={{ padding: "0.4rem 0.7rem" }}>
          {String(idx + 1).padStart(2, "0")}/{String(queue.length).padStart(2, "0")}
        </span>
      </div>

      <button
        onClick={() => setFlipped((f) => !f)}
        className="w-full text-left paper-card relative overflow-hidden cursor-pointer hover:translate-y-[-2px] transition-transform"
        style={{
          background: flipped ? accent : "#fffaf0",
          color: flipped ? "#fffaf0" : "var(--color-ink)",
          minHeight: 320,
          padding: "2rem 2rem",
        }}
        aria-label="Flip card"
      >
        <div className="tape tape-tr" style={{ background: kindColor }} />
        <div className="flex items-center justify-between mb-5">
          <span
            className="font-display text-[11px] inline-flex items-center justify-center px-2 py-0.5"
            style={{
              background: kindColor,
              color: "#fffaf0",
              border: "2px solid var(--color-ink)",
            }}
          >
            {KIND_LABEL[card.kind]}
          </span>
          <span
            className="font-mono text-[10px] uppercase tracking-[0.14em]"
            style={{
              color: flipped
                ? "rgba(255,250,240,0.65)"
                : "var(--color-ink-mute)",
            }}
          >
            {flipped ? "ANSWER" : "TAP TO FLIP"}
          </span>
        </div>
        <div
          className={
            flipped
              ? "font-serif text-[20px] leading-[1.45] whitespace-pre-wrap"
              : "font-display text-[26px] leading-[1.2]"
          }
          style={{
            color: flipped ? "#fffaf0" : "var(--color-ink)",
            letterSpacing: flipped ? "-0.005em" : "-0.01em",
          }}
        >
          {flipped ? card.back : card.front}
        </div>
      </button>

      <div className="mt-5 flex items-center justify-between gap-3">
        <button onClick={showAgain} className="btn-arcade btn-tomato">
          ↺ SHOW AGAIN
        </button>
        <span
          className="font-mono text-[11px] uppercase tracking-[0.14em]"
          style={{ color: "var(--color-ink-soft)" }}
        >
          knew {tally.knew} · again {tally.again}
        </span>
        <button
          onClick={knewIt}
          disabled={!flipped}
          className="btn-arcade btn-lime"
          title={!flipped ? "Flip the card first" : undefined}
        >
          ★ KNEW IT
        </button>
      </div>
      {!flipped && (
        <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-[color:var(--color-ink-mute)]">
          flip the card to grade yourself
        </p>
      )}
    </section>
  );
}

function Tile({
  label,
  value,
  bg,
  fg,
}: {
  label: string;
  value: string;
  bg: string;
  fg: string;
}) {
  return (
    <div className="paper-card p-4" style={{ background: bg, color: fg }}>
      <div
        className="font-mono text-[10px] uppercase tracking-[0.16em] mb-1"
        style={{ opacity: 0.85, fontWeight: 700 }}
      >
        {label}
      </div>
      <div className="font-display text-[26px] leading-none">{value}</div>
    </div>
  );
}
