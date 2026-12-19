import { Check, X } from "lucide-react";

import FadeIn from "@/components/animations/FadeIn";
import { comparisonRows } from "@/data/landing";

function Mark({ yes }) {
  return yes ? (
    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-success/15 text-success">
      <Check size={14} strokeWidth={3} aria-label="Yes" />
    </span>
  ) : (
    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-danger/10 text-danger">
      <X size={14} strokeWidth={3} aria-label="No" />
    </span>
  );
}

export default function Comparison() {
  return (
    <section id="compare" className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
              Comparison
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              JDReady vs Manual Review
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mt-12 overflow-x-auto rounded-2xl border border-border bg-surface shadow-card">
            <div className="min-w-130">
              <div className="grid grid-cols-[2fr_1fr_1fr] border-b border-border bg-background text-sm font-semibold">
                <div className="p-4 text-ink-secondary">Feature</div>

                <div className="bg-primary-soft p-4 text-center text-primary">
                  JDReady
                </div>

                <div className="p-4 text-center text-ink-secondary">Manual</div>
              </div>

              {comparisonRows.map((row, index) => (
                <div
                  key={row.label}
                  className={`grid grid-cols-[2fr_1fr_1fr] text-sm ${
                    index !== comparisonRows.length - 1
                      ? "border-b border-border/70"
                      : ""
                  }`}
                >
                  <div className="p-4 text-ink">{row.label}</div>

                  <div className="flex items-center justify-center bg-primary-soft/60 p-4">
                    <Mark yes={row.jdready} />
                  </div>

                  <div className="flex items-center justify-center p-4">
                    <Mark yes={row.manual} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
