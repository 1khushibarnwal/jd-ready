"use client";

import { motion } from "motion/react";
import { steps } from "@/data/landing";
import { fadeUp, staggerContainer } from "@/components/animations/variants";

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-t border-border bg-surface/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
        >
          <motion.div
            variants={fadeUp}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
              Workflow
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              How it works
            </h2>
          </motion.div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="group relative flex gap-4 rounded-2xl border border-border bg-surface p-6 shadow-card transition-colors hover:border-primary/40"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 250,
                  }}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-sm font-semibold text-primary-foreground shadow-glow"
                >
                  {index + 1}
                </motion.div>

                <div className="min-w-0">
                  <h3 className="mb-2 font-display text-lg font-semibold text-ink">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
