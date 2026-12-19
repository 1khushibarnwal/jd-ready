import FadeIn from "@/components/animations/FadeIn";
import AnimatedCard from "@/components/animations/AnimatedCard";
import { features } from "@/data/landing";

// Bento layout on a 6-column grid: the first two cards are featured (half
// width), the rest sit three-across below. Falls back to 1–2 columns on
// smaller screens.
function spanFor(index) {
  return index < 2 ? "lg:col-span-3" : "lg:col-span-2";
}

export default function Features() {
  return (
    <section
      id="features"
      className="relative border-t border-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
              Features
            </p>

            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Everything you need to land more interviews
            </h2>

            <p className="mt-4 text-ink-secondary">
              Analyze resumes, compare job descriptions, build ATS-friendly
              resumes and prepare for interviews — all in one place.
            </p>
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const featured = index < 2;

            return (
              <AnimatedCard
                key={feature.title}
                className={`group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-card transition-shadow hover:border-primary/40 hover:shadow-lift ${spanFor(index)} ${featured ? "sm:p-8" : ""}`}
              >
                {/* Corner glow on hover */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="relative">
                  <div
                    className={`mb-5 flex items-center justify-center rounded-xl bg-primary-soft text-primary ring-1 ring-primary/15 ${featured ? "h-12 w-12" : "h-11 w-11"}`}
                  >
                    <Icon size={featured ? 22 : 20} />
                  </div>

                  <h3
                    className={`font-display font-semibold text-ink ${featured ? "text-xl" : "text-lg"}`}
                  >
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-ink-secondary">
                    {feature.description}
                  </p>
                </div>
              </AnimatedCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
