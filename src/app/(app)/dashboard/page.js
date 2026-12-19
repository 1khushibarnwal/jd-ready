import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { FileSearch } from "lucide-react";
import ResumeAnalyzer from "@/components/ResumeAnalyzer";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="max-w-2xl mx-auto w-full px-4 py-12">
      <div className="mb-8">
        <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary ring-1 ring-primary/15">
          <FileSearch size={20} />
        </span>
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink mb-2">
          Analyze your resume
        </h1>
        <p className="text-sm text-ink-secondary">
          Upload your resume and paste a job description to see how well they
          match.
        </p>
      </div>

      <ResumeAnalyzer />
    </div>
  );
}
