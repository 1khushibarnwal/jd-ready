import Link from "next/link";
import { FaGithub as Github } from "react-icons/fa";
import Logo from "@/components/Logo";

const linkClass = "text-ink-secondary transition-colors hover:text-primary";

export default function Footer({ session }) {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 md:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-2.5">
            <Logo size={32} className="rounded-lg" />

            <span className="font-display text-lg font-bold text-ink">
              JDReady
            </span>
          </div>

          <p className="text-sm leading-7 text-ink-secondary">
            Helping developers optimize resumes, prepare for interviews and land
            better jobs.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-ink">Product</h3>

          <ul className="space-y-3 text-sm">
            <li>
              <a href="#features" className={linkClass}>
                Features
              </a>
            </li>

            <li>
              <a href="#how-it-works" className={linkClass}>
                How it Works
              </a>
            </li>

            <li>
              <a href="#compare" className={linkClass}>
                Comparison
              </a>
            </li>

            <li>
              <a href="#faq" className={linkClass}>
                FAQ
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-ink">Account</h3>

          <ul className="space-y-3 text-sm">
            {session ? (
              <>
                <li>
                  <Link href="/dashboard" className={linkClass}>
                    Dashboard
                  </Link>
                </li>

                <li>
                  <Link href="/account" className={linkClass}>
                    Account
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link href="/signup" className={linkClass}>
                    Sign Up
                  </Link>
                </li>

                <li>
                  <Link href="/login" className={linkClass}>
                    Log In
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-ink">Tools</h3>

          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/dashboard" className={linkClass}>
                Resume Analysis
              </Link>
            </li>

            <li>
              <Link href="/compare" className={linkClass}>
                Compare against multiple JDs
              </Link>
            </li>

            <li>
              <Link href="/builder" className={linkClass}>
                Resume Builder
              </Link>
            </li>

            <li>
              <Link href="/cover-letter" className={linkClass}>
                Cover Letters
              </Link>
            </li>

            <li>
              <Link href="/interview-prep" className={linkClass}>
                Interview Prep
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-sm text-ink-secondary sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>© {new Date().getFullYear()} JDReady</span>

          <div className="flex items-center gap-5">
            <Link
              href="/about"
              className="transition-colors hover:text-primary"
            >
              About
            </Link>
            <Link
              href="/privacy"
              className="transition-colors hover:text-primary"
            >
              Privacy
            </Link>

            <a
              href="https://github.com/1khushibarnwal/jd-ready"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="JDReady on GitHub"
              title="JDReady on GitHub"
              className="transition-colors hover:text-primary"
            >
              <Github size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
