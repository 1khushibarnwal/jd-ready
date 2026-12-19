import Link from "next/link";
import Logo from "@/components/Logo";

// Shared frame for login / signup / password-reset pages: brand mark on top,
// form inside a soft card, subtle glow + grid behind.
export default function AuthShell({ children }) {
  return (
    <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-background px-4 py-14">
      <div
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 opacity-50"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
      />

      <div className="relative w-full max-w-md">
        <Link
          href="/"
          className="mb-6 flex items-center justify-center gap-2.5"
        >
          <Logo size={36} className="rounded-[10px] shadow-sm" />
          <span className="font-display text-2xl font-bold tracking-tight text-ink">
            JDReady
          </span>
        </Link>

        <div className="rounded-2xl border border-border bg-surface p-7 shadow-lift sm:p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
