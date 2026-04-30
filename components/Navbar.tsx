import Link from "next/link";
import AuthButton from "./AuthButton";
import MistakeBadge from "./MistakeBadge";

export default function Navbar() {
  return (
    <header className="relative z-30 border-b-2 border-[color:var(--color-ink)] bg-[color:var(--color-paper)]">
      <div className="max-w-[1200px] mx-auto px-5 h-16 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 group">
          <CoinSlot />
          <span className="font-display text-[22px] leading-none tracking-tight">
            AP STATS
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          <NavItem href="/" label="UNITS" />
          <NavItem href="/daily" label="DAILY" />
          <NavItem href="/mcq" label="DRILL" />
          <NavItem href="/review" label="QUEUE" extra={<MistakeBadge />} />
          <NavItem href="/exam" label="EXAM" />
          <NavItem href="/results" label="REPORT" />
        </nav>

        <div className="flex items-center gap-2">
          <AuthButton />
          <Link href="/exam" className="btn-arcade btn-pink btn-sm">
            ▶ Play
          </Link>
        </div>
      </div>
    </header>
  );
}

function NavItem({
  href,
  label,
  extra,
}: {
  href: string;
  label: string;
  extra?: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="font-display text-[12px] tracking-[0.05em] px-3 py-2 hover:bg-[color:var(--color-mustard)] transition-colors inline-flex items-center gap-1.5 border-2 border-transparent hover:border-[color:var(--color-ink)]"
    >
      {label}
      {extra}
    </Link>
  );
}

function CoinSlot() {
  return (
    <span
      className="inline-flex items-center justify-center w-9 h-9 border-2 border-[color:var(--color-ink)] bg-[color:var(--color-pink)]"
      style={{ boxShadow: "3px 3px 0 0 var(--color-ink)" }}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
          d="M3 14 Q 7 4, 10 10 T 17 8"
          stroke="#fffaf0"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="10" cy="14.5" r="1.6" fill="#fffaf0" />
      </svg>
    </span>
  );
}
