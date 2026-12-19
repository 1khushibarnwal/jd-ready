"use client";

import { motion } from "motion/react";
import { CheckCircle2, XCircle, Lightbulb, ArrowUpRight } from "lucide-react";

import Counter from "@/components/animations/Counter";

const SCORE = 82;
const RADIUS = 46;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const matched = ["React", "Node.js", "MongoDB", "Express"];
const missing = ["Docker", "GraphQL"];

export default function AnalysisCard() {
  return (
    <div className="relative">
      {/* Glow behind the card */}
      <div
        aria-hidden
        className="absolute inset-4 -z-10 rounded-3xl bg-primary/25 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.5 }}
        className="overflow-hidden rounded-2xl border border-border bg-surface shadow-lift"
      >
        {/* Browser-style chrome */}
        <div className="flex items-center gap-2 border-b border-border bg-background px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
          <span className="ml-3 rounded-md border border-border bg-surface px-3 py-0.5 text-xs text-ink-secondary">
            Sample analysis
          </span>
        </div>

        <div className="p-6">
          {/* Score row */}
          <div className="flex items-center gap-5">
            <div className="relative h-28 w-28 shrink-0">
              <svg
                viewBox="0 0 112 112"
                className="h-full w-full -rotate-90"
                aria-hidden
              >
                <circle
                  cx="56"
                  cy="56"
                  r={RADIUS}
                  fill="none"
                  strokeWidth="9"
                  className="stroke-border"
                />
                <motion.circle
                  cx="56"
                  cy="56"
                  r={RADIUS}
                  fill="none"
                  strokeWidth="9"
                  strokeLinecap="round"
                  className="stroke-success"
                  strokeDasharray={CIRCUMFERENCE}
                  initial={{ strokeDashoffset: CIRCUMFERENCE }}
                  animate={{
                    strokeDashoffset: CIRCUMFERENCE * (1 - SCORE / 100),
                  }}
                  transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Counter
                  value={SCORE}
                  className="font-mono text-3xl font-bold leading-none text-ink"
                />
                <span className="mt-1 text-[11px] uppercase tracking-wider text-ink-secondary">
                  / 100
                </span>
              </div>
            </div>

            <div className="min-w-0">
              <p className="text-sm font-medium text-ink-secondary">
                Match score
              </p>
              <p className="font-display text-xl font-bold text-ink">
                Strong fit
              </p>
              <p className="mt-1 flex items-center gap-1 text-sm text-success">
                <ArrowUpRight size={14} />2 skills away from a perfect match
              </p>
            </div>
          </div>

          {/* Skills */}
          <div className="mt-6 grid grid-cols-2 gap-5">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-success">
                Matched
              </p>
              <div className="flex flex-wrap gap-2">
                {matched.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.08 }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-success/25 bg-success/10 px-2.5 py-1 text-xs font-medium text-success"
                  >
                    <CheckCircle2 size={12} />
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-danger">
                Missing
              </p>
              <div className="flex flex-wrap gap-2">
                {missing.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + i * 0.08 }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-danger/25 bg-danger/10 px-2.5 py-1 text-xs font-medium text-danger"
                  >
                    <XCircle size={12} />
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>

          {/* Suggestion teaser */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="mt-6 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary-soft p-3.5"
          >
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Lightbulb size={14} />
            </span>
            <p className="text-sm leading-relaxed text-ink-secondary">
              <span className="font-semibold text-ink">Suggestion: </span>
              Add a bullet showing how you containerized a service — approve it
              and it goes straight into your resume.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
