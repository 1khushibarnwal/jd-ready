import { Plus } from "lucide-react";

import FadeIn from "@/components/animations/FadeIn";
import { faqs } from "@/data/landing";

export default function FAQ() {
  return (
    <section
      id="faq"
      className="border-t border-border bg-surface/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
              FAQ
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>
        </FadeIn>

        <div className="mt-12 space-y-3">
          {faqs.map((faq, index) => (
            <FadeIn key={faq.q} delay={index * 0.06}>
              <details className="group rounded-2xl border border-border bg-surface px-5 py-4 shadow-card transition-colors open:border-primary/40 hover:border-primary/30">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-ink sm:text-base [&::-webkit-details-marker]:hidden">
                  {faq.q}

                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary transition-transform duration-200 group-open:rotate-45">
                    <Plus size={15} />
                  </span>
                </summary>

                <p className="mt-4 leading-7 text-ink-secondary">{faq.a}</p>
              </details>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
