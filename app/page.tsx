import Link from "next/link";
import Navbar from "@/components/Navbar";
import ContinueHero from "@/components/ContinueHero";
import DailyTile from "@/components/DailyTile";
import ExamCountdown from "@/components/ExamCountdown";
import UnitBadge from "@/components/UnitBadge";
import unitsData from "@/data/units.json";
import type { Unit } from "@/lib/types";

const units = unitsData as Unit[];

const ROTATIONS = [-1.6, 1.2, -0.8, 1.8, -1.4, 0.6, -2, 1, -0.5];

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="px-5 pb-32">
        <Hero />
        <UnitGrid />
        <HowItPlays />
        <FinalCallout />
      </main>
      <Footer />
    </>
  );
}

function Hero() {
  return (
    <section className="max-w-[1200px] mx-auto pt-12 md:pt-20 pb-16 relative">
      <div className="grid md:grid-cols-12 gap-8 items-end">
        <div className="md:col-span-8 drift-up">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="sticker">★ insert coin</span>
            <span className="eyebrow">A study arcade · est 2026</span>
          </div>
          <h1 className="display-mega">
            AP <span style={{ color: "var(--color-pink)" }}>STATS</span>
            <br />
            <span
              className="font-serif italic"
              style={{
                fontSize: "0.42em",
                letterSpacing: "0",
                color: "var(--color-cobalt)",
                lineHeight: 1.1,
              }}
            >
              the only review you'll actually
              <br /> want to play.
            </span>
          </h1>
          <p className="mt-7 max-w-[600px] text-[17px] leading-[1.55] text-[color:var(--color-ink-soft)]">
            Drill MCQs with a confidence dial, fight unit bosses, work FRQs
            against the rubric, and run the full timed exam. Every wrong
            answer comes back on a schedule until you nail it.
          </p>

          <div className="mt-8">
            <ContinueHero />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link href="/exam" className="btn-arcade btn-paper btn-sm">
              FULL EXAM →
            </Link>
            <Link href="/results" className="btn-arcade btn-paper btn-sm">
              SEE REPORT
            </Link>
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col items-start gap-5 drift-up" style={{ animationDelay: "0.15s" }}>
          <ExamCountdown />
          <DailyTile />
        </div>
      </div>
    </section>
  );
}

function UnitGrid() {
  return (
    <section className="max-w-[1200px] mx-auto pt-6 pb-12">
      <div className="flex items-end justify-between mb-8 gap-4 flex-wrap">
        <div>
          <div className="eyebrow mb-2">PICK A LEVEL</div>
          <h2 className="display-lg">Nine units. Nine bosses.</h2>
        </div>
        <span className="sticker bg-[color:var(--color-cobalt)]" style={{ background: "var(--color-cobalt)", color: "#fffaf0" }}>
          ★ 63 mcqs · 18 frqs · 80 cards
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {units.map((unit, i) => (
          <UnitCard key={unit.id} unit={unit} rotation={ROTATIONS[i] ?? 0} />
        ))}
      </div>
    </section>
  );
}

function UnitCard({ unit, rotation }: { unit: Unit; rotation: number }) {
  const lightAccent = unit.color + "22";
  return (
    <Link
      href={`/unit/${unit.id}`}
      className="group block"
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <div
        className="paper-card p-5 transition-transform group-hover:rotate-0 group-hover:translate-y-[-3px] relative"
        style={{ background: "#fffaf0" }}
      >
        <div className="tape tape-tr" />
        <div className="flex items-start justify-between gap-3 mb-4">
          <div
            className="font-display text-[14px] inline-flex items-center justify-center px-2.5 py-1 border-2 border-[color:var(--color-ink)]"
            style={{ background: unit.color, color: "#fffaf0" }}
          >
            UNIT {unit.numeral}
          </div>
          <UnitBadge unitId={unit.id} />
        </div>

        <div
          className="font-serif text-[24px] leading-[1.05]"
          style={{ color: unit.color, letterSpacing: "-0.005em" }}
        >
          {unit.title}
        </div>
        <p className="mt-2 text-[13.5px] text-[color:var(--color-ink-soft)] leading-[1.5]">
          {unit.tagline}.
        </p>

        <div
          className="mt-4 px-3 py-2 -mx-1 border-2 border-dashed flex items-center justify-between"
          style={{ borderColor: unit.color, background: lightAccent }}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[color:var(--color-ink-soft)]">
            BOSS
          </span>
          <span className="font-display text-[11px] tracking-tight text-right" style={{ color: unit.color }}>
            {unit.bossName.toUpperCase()}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, j) => (
              <span
                key={j}
                className="w-3.5 h-3.5"
                style={{
                  background:
                    j < unit.difficulty
                      ? unit.color
                      : "transparent",
                  border: "1.5px solid var(--color-ink)",
                  transform: "rotate(45deg)",
                }}
              />
            ))}
            <span className="ml-1.5 font-mono text-[10px] uppercase text-[color:var(--color-ink-mute)]">
              diff
            </span>
          </div>
          <span className="font-mono text-[11px] text-[color:var(--color-ink-soft)]">
            {unit.weight}
          </span>
        </div>
      </div>
    </Link>
  );
}

function HowItPlays() {
  const items = [
    {
      n: "01",
      title: "DRILL",
      body: "Pick a unit, set your confidence, lock it in. Right + confident scores big. Wrong + confident hurts.",
      color: "#ff3d7f",
    },
    {
      n: "02",
      title: "BOSS",
      body: "Five questions, no retries, no explanations until the end. Win 4/5 to claim the unit's pin.",
      color: "#2742d8",
    },
    {
      n: "03",
      title: "EXAM",
      body: "Full timed simulator. Self-grade FRQs against the real rubric. Every result lands in your report.",
      color: "#00a896",
    },
  ];
  return (
    <section className="max-w-[1200px] mx-auto py-16">
      <div className="eyebrow mb-3">HOW IT PLAYS</div>
      <h2 className="display-lg mb-10">Three modes, one mission.</h2>
      <div className="grid sm:grid-cols-3 gap-5">
        {items.map((it, i) => (
          <div
            key={it.n}
            className="paper-card p-6"
            style={{
              background: "#fffaf0",
              transform: `rotate(${i === 0 ? -0.8 : i === 1 ? 0.4 : -0.4}deg)`,
            }}
          >
            <div
              className="font-display text-[40px] leading-none mb-2"
              style={{ color: it.color, letterSpacing: "-0.02em" }}
            >
              {it.n}
            </div>
            <div className="font-display text-[22px] mb-2 tracking-wide">
              {it.title}
            </div>
            <p className="text-[14px] leading-[1.6] text-[color:var(--color-ink-soft)]">
              {it.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FinalCallout() {
  return (
    <section className="max-w-[1200px] mx-auto pt-6">
      <div
        className="paper-card relative overflow-hidden p-8 md:p-14"
        style={{ background: "var(--color-cobalt)", color: "#fffaf0" }}
      >
        <div
          aria-hidden
          className="absolute -right-12 -top-12 w-48 h-48 opacity-25"
          style={{
            background:
              "repeating-linear-gradient(45deg, #ffe066 0 14px, transparent 14px 28px)",
          }}
        />
        <div className="relative">
          <div className="eyebrow mb-3" style={{ color: "#ffe066" }}>
            FREE PLAY · NO ACCOUNT
          </div>
          <h3 className="display-xl max-w-[820px]">
            Quit doom-scrolling.
            <br />
            <span style={{ color: "#ffe066" }}>Beat the exam.</span>
          </h3>
          <p
            className="mt-5 max-w-[560px] text-[16px] leading-[1.55]"
            style={{ color: "#fffaf0cc" }}
          >
            Everything saves to your browser. Clear it any time from the
            report. No login. No subscription.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/unit/1" className="btn-arcade btn-pink">
              ▶ START
            </Link>
            <Link href="/exam" className="btn-arcade" style={{ background: "#ffe066" }}>
              TAKE THE EXAM →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative z-10 px-5 pb-10 pt-6">
      <div className="max-w-[1200px] mx-auto border-t-2 border-[color:var(--color-ink)] pt-5 flex flex-wrap items-center justify-between gap-4">
        <div className="font-display text-[13px] tracking-wide">AP STATS · STUDY ARCADE</div>
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--color-ink-soft)]">
          made for kids who hate flashcards
        </div>
      </div>
    </footer>
  );
}
