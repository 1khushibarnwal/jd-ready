import Link from "next/link";
import { ArrowRight, ShieldCheck, FileText, Sparkles } from "lucide-react";

import FadeIn from "@/components/animations/FadeIn";
import AnimatedButton from "@/components/animations/AnimatedButton";

import AnalysisCard from "./AnalysisCard";

// Factual trust points drawn from what the product actually does.
const trustPoints = [
  { icon: FileText, label: "PDF & DOCX supported" },
  { icon: ShieldCheck, label: "Nothing changes without your approval" },
  { icon: Sparkles, label: "No invented experience" },
];

export default function Hero({ session }) {
  return (
    <section className="relative overflow-hidden">
      {/* Backdrop: grid + soft colored glows */}
      <div
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-40 h-96 w-96 rounded-full bg-accent/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-10">
        <FadeIn>
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 py-1.5 pl-2 pr-4 text-sm font-medium text-ink-secondary shadow-card backdrop-blur">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-soft text-primary">
                <Sparkles size={13} />
              </span>
              AI Resume Intelligence
            </p>

            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
              Know exactly why your resume is{" "}
              <span className="text-gradient">not landing interviews.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-secondary">
              Upload your resume, compare it against any job description,
              discover missing skills, generate ATS-friendly resumes, create
              tailored cover letters, and prepare for interviews — all powered
              by AI.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              {session ? (
                <AnimatedButton>
                  <Link
                    href="/dashboard"
                    className="btn-primary px-6 py-3 text-[15px]"
                  >
                    Go to Dashboard
                    <ArrowRight size={16} />
                  </Link>
                </AnimatedButton>
              ) : (
                <>
                  <AnimatedButton>
                    <Link
                      href="/signup"
                      className="btn-primary px-6 py-3 text-[15px]"
                    >
                      Get Started Free
                      <ArrowRight size={16} />
                    </Link>
                  </AnimatedButton>

                  <AnimatedButton>
                    <Link
                      href="/login"
                      className="btn-secondary px-6 py-3 text-[15px]"
                    >
                      Log In
                    </Link>
                  </AnimatedButton>
                </>
              )}
            </div>

            <ul className="mt-10 flex flex-col gap-3 text-sm text-ink-secondary sm:flex-row sm:flex-wrap sm:gap-x-6">
              {trustPoints.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2">
                  <Icon size={15} className="text-success" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <AnalysisCard />
        </FadeIn>
      </div>
    </section>
  );
}
