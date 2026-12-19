import Link from "next/link";
import { ArrowRight } from "lucide-react";

import FadeIn from "@/components/animations/FadeIn";
import AnimatedButton from "@/components/animations/AnimatedButton";

export default function CTA({ session }) {
  return (
    <section className="border-t border-border px-4 py-20 sm:px-6 sm:py-24">
      <FadeIn>
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#4f46e5] via-[#5b54f0] to-[#7c3aed] px-6 py-16 text-center shadow-lift sm:px-12 sm:py-20">
          {/* Decorative glows */}
          <div
            aria-hidden
            className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/15 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-[#e8b923]/25 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Ready to land more interviews?
            </h2>

            <p className="mt-4 text-base text-white/80 sm:text-lg">
              Upload your resume and let AI tell you exactly what recruiters are
              looking for.
            </p>

            <AnimatedButton className="mt-9 inline-block">
              <Link
                href={session ? "/dashboard" : "/signup"}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-semibold text-[#3b33c4] shadow-lg transition hover:bg-white/90"
              >
                {session ? "Go to Dashboard" : "Get Started Free"}
                <ArrowRight size={16} />
              </Link>
            </AnimatedButton>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
