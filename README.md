# JDReady

Upload your resume and a job description, and get an instant match score, the skills you're missing, and what to fix — plus a resume builder, tailored cover letters, mock interview practice, and side-by-side job comparisons, all saved to your account.

---

## Live Demo

🚀 **[Try JDReady](https://jd-ready.vercel.app)**

> Analyze your resume against a job description, generate tailored resume content, practice interviews, and manage your job-search history in one place.

---
## 🚀 Why JDReady?

**Stop guessing. Start applying strategically.**

Job hunting isn't just about having a good resume. It's about having the right resume for the right job.

You can spend hours applying to positions, tweaking your resume, writing cover letters, and preparing for interviews—without knowing whether your profile actually aligns with what employers are looking for.

**JDReady helps you eliminate that guesswork.**

### 🎯 Your Job Search, Smarter

JDReady is an AI-powered job preparation platform that helps you understand where you stand, identify what needs improvement, and prepare more strategically for your next opportunity.

### Why Use JDReady?

- **Know Your Fit Before You Apply:** Analyze your resume against a job description to discover your match score, relevant skills, missing skills, and specific areas that need improvement.
- **Consistent, Reliable Scoring:** Multi-sample AI consensus with median score aggregation helps reduce scoring variability. Results are cached for the same resume–job description pair, so you don't have to repeat the analysis.
- **Improve Without Losing Control:** Review resume suggestions individually, generate tailored wording with AI, edit it yourself, and apply only the changes you approve. Your experience stays yours.
- **Find the Right Opportunities:** Compare multiple job descriptions side by side and discover which roles align best with your current resume.
- **Build a Resume From Scratch:** No existing resume? Use the guided ATS-friendly builder to create a professional resume with clean, single-column templates.
- **Create Tailored Applications:** Generate job-specific resume content and customized cover letters without inventing qualifications or experience you don't have.
- **Prepare for Interviews:** Practice behavioral and technical questions tailored to your resume and target role, receive feedback on your answers, and track your performance across sessions.
- **Keep Everything Organized:** Your resume analyses, cover letters, and interview sessions are saved in one place, making your job search easier to manage.

### 🧩 More Than a Resume Checker

JDReady isn't just designed to tell you whether your resume matches a job.

It's designed to help you **understand the gap, improve your application, and prepare for the opportunity.**

Resume analysis, resume optimization, job comparison, resume building, cover letters, and interview preparation—all in one platform.

**One platform. Better applications. Smarter preparation.**
---

## Features

- 🔐 **Authentication** — signup, login, logout via NextAuth (Credentials provider), plus forgot/reset password by email
- 📄 **Resume analysis** — upload a resume (.pdf/.docx) and a job description, get an AI-scored match with matched skills, missing skills, and concrete suggestions
- 🎯 **Stable, cached scoring** — each match score is computed from a multi-sample AI consensus (median of several passes, not a single roll of the dice) and cached per resume+job-description pair, so re-analyzing the same pair always returns the same result instantly
- ✨ **AI-guided resume tweaks** — review each suggestion individually, optionally ask AI (💡) to draft the exact wording and tell you where it belongs, edit it however you want, then apply only what you approve — nothing is changed on your resume without explicit, per-suggestion confirmation. Download the result as a formatted PDF or plain text
- 📊 **Compare multiple jobs** — paste several job descriptions at once and see, ranked, which role your resume fits best
- 🧱 **ATS-friendly resume builder** — no resume yet? Build one with a guided form, pick from multiple templates (Minimal, Modern, Compact), and export a clean, single-column PDF that parses reliably
- 🧩 **Generate from a job description** — paste a JD and the skills you already know, get a tailored summary, prioritized skills, and honest strength bullets to start from, without inventing experience you don't have
- ✉️ **Cover letter generator** — generate a tailored cover letter from your resume and a job description, then download it as a PDF
- 🎙️ **Mock interview practice** — answer behavioral and technical questions tailored to your resume and the role, get scored feedback per answer, and keep going for as many rounds as you want
- 📈 **Interview score charts** — visualize how you're doing across a session
- 🕘 **Full history** — every analysis, cover letter, and interview session is saved and revisitable, with undo-able deletes
- 👤 **Account settings** — edit profile, and permanently delete your account and all associated data on request
- 🌗 **Light/dark theme** — persists across sessions, with a toggle on both the landing page and the authenticated app
- 🛟 **Resilient by design** — friendly loading states during navigation and data fetches, an offline/reconnect banner, and polite custom error and 404 pages instead of framework defaults
- 🔎 Custom 404 page — friendly fallback for any unmatched route
---

## Tech Stack

**Framework:** Next.js (App Router), React

**Styling:** Tailwind CSS

**Auth:** NextAuth (Credentials provider), bcryptjs for password hashing

**Database:** MongoDB + Mongoose

**AI:** Groq SDK (resume/JD analysis, resume content generation, cover letters, interview questions & feedback)

**Files:** `pdf-parse` + `mammoth` (parsing uploaded .pdf/.docx resumes), `@react-pdf/renderer` (generating resume & cover letter PDFs), Cloudinary (file hosting)

**Email:** Resend (password reset)

**Validation:** Zod

**Charts/Icons:** Recharts, Lucide

---

## Libraries Used

| Library               | Purpose                                                              |
| --------------------- | -------------------------------------------------------------------- |
| `next`                | App framework (routing, API routes, middleware)                      |
| `react` / `react-dom` | UI library                                                           |
| `next-auth`           | Authentication (Credentials provider, session/JWT)                   |
| `bcryptjs`            | Password hashing                                                     |
| `mongoose`            | MongoDB object modeling                                              |
| `zod`                 | Request/schema validation                                            |
| `groq-sdk`            | AI analysis, resume content generation, cover letters, interview Q&A |
| `pdf-parse`           | Extracting text from uploaded PDF resumes                            |
| `mammoth`             | Extracting text from uploaded .docx resumes                          |
| `@react-pdf/renderer` | Generating downloadable resume/cover letter PDFs                     |
| `cloudinary`          | Hosting uploaded/generated files                                     |
| `resend`              | Transactional email (password reset)                                 |
| `recharts`            | Interview score charts                                               |
| `lucide-react`        | Icon set used throughout the UI                                      |
| `next-themes`         | Light/dark theme toggle with persistence                             |
| `tailwindcss`         | Utility-first CSS framework                                          |

---

## Project Structure

```
jd-ready/
├── src/
│   ├── app/
│   │   ├── (app)/                  # Authenticated routes
│   │   │   ├── dashboard/
│   │   │   ├── builder/
│   │   │   ├── compare/
│   │   │   ├── cover-letter/
│   │   │   ├── interview-prep/
│   │   │   ├── history/
│   │   │   ├── account/
│   │   │   ├── loading.js
│   │   │   └── error.js
│   │   │
│   │   ├── api/                    # API route handlers
│   │   │   ├── auth/
│   │   │   ├── analyze/
│   │   │   ├── compare/
│   │   │   ├── builder/
│   │   │   │   └── generate/
│   │   │   ├── cover-letters/
│   │   │   ├── interview/
│   │   │   ├── history/
│   │   │   ├── resumes/
│   │   │   │   ├── tweak/          # Apply approved suggestions to resume text
│   │   │   │   │   └── download/   # Render the tweaked resume as a PDF
│   │   │   │   └── suggest-wording/ # AI drafts exact wording + placement per suggestion
│   │   │   ├── account/
│   │   │   ├── signup/
│   │   │   ├── forgot-password/
│   │   │   └── reset-password/
│   │   │
│   │   ├── about/
│   │   ├── privacy/
│   │   ├── login/
│   │   ├── signup/
│   │   ├── forgot-password/
│   │   ├── reset-password/
│   │   ├── layout.js
│   │   ├── page.js
│   │   ├── providers.js
│   │   ├── loading.js
│   │   ├── error.js
│   │   ├── global-error.js
│   │   └── not-found.js
│   │
│   ├── components/
│   │   ├── landing/                # Landing page components
│   │   │   ├── Hero.js
│   │   │   ├── Features.js
│   │   │   ├── HowItWorks.js
│   │   │   ├── Comparison.js
│   │   │   ├── FAQ.js
│   │   │   ├── CTA.js
│   │   │   ├── Header.js
│   │   │   └── Footer.js
│   │   │
│   │   ├── animations/             # Shared motion primitives
│   │   │
│   │   ├── ResumeAnalyzer.js
│   │   ├── ResumeBuilder.js
│   │   ├── CompareTool.js
│   │   ├── CoverLetterGenerator.js
│   │   ├── InterviewPractice.js
│   │   ├── HistoryList.js
│   │   ├── EditProfileForm.js
│   │   ├── PasswordInput.js
│   │   ├── ThemeToggle.js
│   │   ├── NetworkStatusBanner.js
│   │   ├── LoadingScreen.js
│   │   ├── GoBackButton.js
│   │   └── ...
│   │
│   ├── data/                       # Static landing page copy
│   │   ├── features.js
│   │   ├── steps.js
│   │   └── faqs.js
│   │
│   ├── hooks/
│   │   └── useUndoableDelete.js
│   │
│   ├── lib/
│   │   ├── groq.js
│   │   ├── mongodb.js
│   │   ├── cloudinary.js
│   │   ├── email.js
│   │   ├── analyzeResume.js
│   │   ├── tweakResume.js          # Applies user-approved edits to resume text
│   │   ├── suggestWording.js       # Drafts grounded wording + placement per suggestion
│   │   ├── parseResumeTextToDraft.js # Restructures tweaked text for PDF export
│   │   ├── generateResumeFromJD.js
│   │   ├── interviewPrep.js
│   │   ├── resumeParser.js
│   │   ├── ResumePDFDocument.js
│   │   └── CoverLetterPDFDocument.js
│   │
│   ├── models/                     # Mongoose schemas
│   │   ├── User.js
│   │   ├── Resume.js
│   │   ├── ResumeDraft.js
│   │   ├── Analysis.js
│   │   ├── CoverLetter.js
│   │   └── InterviewSession.js
│   │
│   ├── auth.js
│   ├── auth.config.js
│   └── proxy.js
│
├── public/
├── package.json
└── README.md
```

---
## Testing

JDReady uses **Vitest** for automated testing of its core application logic.

The current test suite focuses on deterministic behavior in the application's AI-powered utilities while mocking external AI dependencies. This keeps the tests fast, reproducible, and independent of live Groq API responses.

### Current Test Coverage

The test suite currently covers the following core utilities:

- `analyzeResume.js` — tests resume/JD analysis logic, including multiple AI responses, failed attempts, score aggregation, and result handling.
- `generateResumeFromJD.js` — tests resume generation and fallback behavior when generated fields are missing.
- `parseResumeTextToDraft.js` — tests conversion of resume text into a normalized structured resume draft.
- `suggestWording.js` — tests parsing and handling of AI-generated wording suggestions.
- `tweakResume.js` — tests resume editing behavior, validation, response parsing, and failure cases.

### Testing Approach

The tests follow the **Arrange → Act → Assert** pattern:

1. **Arrange** — prepare inputs and mock external dependencies.
2. **Act** — execute the function being tested.
3. **Assert** — verify that the returned result or behavior matches the expected outcome.

Because these utilities communicate with the Groq API, the API is mocked during testing rather than making real network requests.

```text
Test Input
    ↓
Mocked Groq Response
    ↓
JDReady Utility
    ↓
Expected Result
```

### Continuous Integration

GitHub Actions runs the project's linting, tests, and production build checks on pushes and pull requests.

```text
Push / Pull Request
        ↓
   GitHub Actions
        ↓
      ESLint
        ↓
      Vitest
        ↓
   Next.js Build
        ↓
    ✓ / ✗
```
---

## Getting Started Locally

### Prerequisites

- Node.js 18+
- A MongoDB Atlas cluster (or local MongoDB)
- API keys for [Groq](https://console.groq.com), [Resend](https://resend.com), and [Cloudinary](https://cloudinary.com)

### 1. Clone the repo

```bash
git clone https://github.com/1khushibarnwal/jd-ready.git
cd jd-ready
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/jdready?retryWrites=true&w=majority
NEXTAUTH_SECRET=your_long_random_secret
NEXTAUTH_URL=http://localhost:3000
GROQ_API_KEY=your_groq_key
RESEND_API_KEY=your_resend_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

### 4. Run it

```bash
npm run dev
```

Visit `http://localhost:3000`.

---

## Deployment

JDReady is a single Next.js app, so it is deployed as one service on Vercel: [https://jd-ready.vercel.app/](https://jd-ready.vercel.app/)

- Set the same environment variables from `.env.local` in your host's dashboard, with `NEXTAUTH_URL` set to your deployed domain.
- Use a MongoDB Atlas cluster with network access opened to your host's IP range (or `0.0.0.0/0` if your host doesn't use fixed IPs).
- Build command: `npm run build` · Start command: `npm start`.

---

## Future Enhancements

Some improvements planned for future versions of JDReady include:

- 🎯 **Role-specific resume optimization** — generate customized resume versions for different job roles
- 📑 **Additional resume templates** — expand the builder with more ATS-friendly layouts and customization options
- 🌍 **LinkedIn & portfolio analysis** — import profile information and provide suggestions to improve online presence
- 🧠 **Adaptive interview coaching** — personalize interview questions based on previous performance and focus on weak areas
- 📅 **Application tracker** — manage job applications, interviews, deadlines, and statuses from a single dashboard
- 📌 **Saved job descriptions** — bookmark and organize job postings for future comparison
- 📈 **Resume improvement tracking** — monitor how resume changes affect ATS match scores over time
- 🌐 **Support for additional file formats** — allow uploads of formats beyond PDF and DOCX
- 🔍 **Deeper ATS analysis** — provide section-level feedback on formatting, keyword density, readability, and recruiter best practices

---

## Security Notes

- Passwords are hashed with bcrypt before storage; the raw password is never persisted.
- Sessions are handled by NextAuth; protected routes (`/dashboard`, `/history`, `/builder`, `/cover-letter`, `/compare`, `/account`, `/interview-prep`) are gated in `proxy.js` and redirect unauthenticated users to `/login`.
- All resumes, analyses, cover letters, and interview sessions are scoped to the authenticated user — no cross-account access.
- Profile updates (name/email) are validated and checked for email uniqueness before saving; the session refreshes immediately so no re-login is needed.
- Password reset always returns a generic success message regardless of whether the email exists, to avoid leaking registered emails, and reset tokens are stored hashed with an expiry.
- Account deletion removes the user's associated data on request.
- See the [Privacy Policy](/privacy) for what's collected, why, and which third parties process it.

---

## License

MIT

---

Built with ❤️ by [Khushi Barnwal](https://github.com/1khushibarnwal)
