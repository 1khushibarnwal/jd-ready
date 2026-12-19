import Link from "next/link";
import {
  ArrowRight,
  FilePen,
  FileSearch,
  Home,
  LogIn,
  Mail,
  MessagesSquare,
  UserPlus,
} from "lucide-react";
import { auth } from "@/auth";
import GoBackButton from "@/components/GoBackButton";
import NotFoundIllustration from "@/components/NotFoundIllustration";

export const metadata = {
  title: "Page not found — JDReady",
};

const memberLinks = [
  {
    href: "/dashboard",
    icon: FileSearch,
    title: "Analyze a resume",
    description: "Score your resume against any job description.",
  },
  {
    href: "/builder",
    icon: FilePen,
    title: "Resume builder",
    description: "Build an ATS-friendly resume from scratch.",
  },
  {
    href: "/cover-letter",
    icon: Mail,
    title: "Cover letters",
    description: "Generate a letter tailored to the role.",
  },
  {
    href: "/interview-prep",
    icon: MessagesSquare,
    title: "Interview prep",
    description: "Practice with questions built for the job.",
  },
];

const guestLinks = [
  {
    href: "/",
    icon: Home,
    title: "Homepage",
    description: "See what JDReady can do for your job search.",
  },
  {
    href: "/login",
    icon: LogIn,
    title: "Log in",
    description: "Pick up where you left off.",
  },
  {
    href: "/signup",
    icon: UserPlus,
    title: "Create an account",
    description: "Start analyzing your resume for free.",
  },
];

export default async function NotFound() {
  const session = await auth();
  const links = session ? memberLinks : guestLinks;

  return (
    <div className="min-h-screen w-full bg-background">
      {/* ---------- Hero scene ---------- */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#3b33c4] via-[#4f46e5] to-[#7c3aed]">
        {/* Decorative glows + dot pattern */}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-white/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-10 right-0 h-96 w-96 rounded-full bg-[#e8b923]/25 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(rgb(255 255 255 / 0.55) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 40%, #000 25%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 50% 40%, #000 25%, transparent 75%)",
          }}
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-4 px-4 pb-28 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-2 lg:gap-10 lg:pb-32">
          <div className="text-center lg:text-left">
            <p
              className="font-display text-[7rem] font-bold leading-none tracking-tighter text-white drop-shadow-[0_6px_0_rgb(20_26_68_/_0.25)] sm:text-[10rem] lg:text-[12rem]"
              aria-hidden
            >
              404
            </p>

            {/* Speech bubble */}
            <div className="relative mx-auto mt-4 max-w-sm rounded-2xl bg-surface p-5 text-left shadow-lift lg:mx-0">
              <span
                aria-hidden
                className="absolute -top-2 left-10 h-4 w-4 rotate-45 bg-surface lg:left-12"
              />
              <h1 className="font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
                This page didn&apos;t make the shortlist.
              </h1>
              <p className="mt-2 text-sm leading-6 text-ink-secondary">
                It doesn&apos;t exist, may have moved, or the link is a little
                off. Let&apos;s get you back on track.
              </p>
            </div>
          </div>

          <NotFoundIllustration className="mx-auto w-full max-w-md drop-shadow-2xl lg:max-w-lg" />
        </div>

        {/* Curved bottom edge blending into the page background */}
        <svg
          aria-hidden
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="absolute bottom-[-1px] left-0 h-12 w-full fill-background sm:h-16 lg:h-20"
        >
          <path d="M0 80 L0 50 Q360 -10 720 40 T1440 30 L1440 80 Z" />
        </svg>
      </section>

      {/* ---------- Where to next ---------- */}
      <section className="mx-auto max-w-5xl px-4 pb-20 pt-6 sm:px-6">
        <h2 className="text-center font-display text-lg font-semibold text-ink sm:text-xl">
          {session
            ? "Jump back into your job search"
            : "Here are some good places to start"}
        </h2>

        <div
          className={`mt-8 grid gap-4 sm:grid-cols-2 ${
            session ? "lg:grid-cols-4" : "lg:grid-cols-3"
          }`}
        >
          {links.map(({ href, icon: Icon, title, description }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col rounded-2xl border border-border bg-surface p-5 shadow-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift"
            >
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary ring-1 ring-primary/15">
                <Icon size={19} />
              </span>
              <span className="flex items-center gap-1.5 font-display font-semibold text-ink">
                {title}
                <ArrowRight
                  size={15}
                  className="-translate-x-1 text-primary opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                />
              </span>
              <span className="mt-1.5 text-sm leading-6 text-ink-secondary">
                {description}
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <GoBackButton />
          <a
            href="https://github.com/1khushibarnwal/jd-ready/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-ink-secondary underline underline-offset-4 transition-colors hover:text-primary"
          >
            Report a broken link
          </a>
        </div>
      </section>
    </div>
  );
}
