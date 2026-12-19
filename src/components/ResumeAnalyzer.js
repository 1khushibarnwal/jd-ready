"use client";

import { useState } from "react";
import { UploadCloud, FileText, CheckCircle2 } from "lucide-react";
import AnalysisResults from "@/components/AnalysisResults";

export default function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [resume, setResume] = useState(null); // { resumeId, filename, fileUrl }
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");
  const [stage, setStage] = useState("idle"); // idle | uploading | analyzing

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setAnalysis(null);

    if (!file) {
      setError("Please choose a resume file (.pdf or .docx)");
      return;
    }
    if (jobDescription.trim().length < 30) {
      setError("Paste a fuller job description (at least 30 characters)");
      return;
    }

    try {
      // Step 1: upload resume
      setStage("uploading");
      const formData = new FormData();
      formData.append("resume", file);

      const uploadRes = await fetch("/api/resumes", {
        method: "POST",
        body: formData,
      });
      const uploadData = await uploadRes.json();

      if (!uploadRes.ok) {
        setError(uploadData.error || "Upload failed");
        setStage("idle");
        return;
      }

      setResume(uploadData);

      // Step 2: analyze
      setStage("analyzing");
      const analyzeRes = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeId: uploadData.resumeId, jobDescription }),
      });
      const analyzeData = await analyzeRes.json();

      if (!analyzeRes.ok) {
        setError(analyzeData.error || "Analysis failed");
        setStage("idle");
        return;
      }

      setAnalysis(analyzeData.analysis);
      setStage("idle");
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
      setStage("idle");
    }
  }

  function handleReset() {
    setFile(null);
    setJobDescription("");
    setResume(null);
    setAnalysis(null);
    setError("");
    setStage("idle");
  }

  const isBusy = stage !== "idle";

  // If we already have a result, show it front-and-center with a way to start over,
  // rather than leaving the (now stale) form sitting above it.
  if (analysis) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-3">
          <div className="text-sm text-ink-secondary min-w-0 truncate">
            Analyzed against:{" "}
            <span className="font-medium text-ink">{resume?.filename}</span>
          </div>
          <button
            onClick={handleReset}
            className="text-sm font-medium text-ink-secondary hover:text-ink underline shrink-0"
          >
            Analyze another
          </button>
        </div>

        {resume && (
          <a
            href={resume.fileUrl}
            className="text-sm underline text-ink-secondary hover:text-ink"
            download
          >
            Download original resume
          </a>
        )}

        <AnalysisResults analysis={analysis} resumeId={resume?.resumeId} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-border bg-surface p-6 shadow-card sm:p-7"
      >
        <div>
          <label
            className="block text-sm font-medium mb-1.5 text-ink"
            htmlFor="resume-file"
          >
            Resume (.pdf or .docx)
          </label>
          <label
            htmlFor="resume-file"
            className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-8 text-center transition-colors focus-within:border-primary has-[:disabled]:opacity-50 ${
              file
                ? "border-success/50 bg-success/5"
                : "border-border bg-background hover:border-primary/50 hover:bg-primary-soft"
            }`}
          >
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-full ${
                file
                  ? "bg-success/15 text-success"
                  : "bg-primary-soft text-primary"
              }`}
            >
              {file ? <CheckCircle2 size={22} /> : <UploadCloud size={22} />}
            </span>
            {file ? (
              <span className="flex max-w-full items-center gap-1.5 text-sm font-medium text-ink">
                <FileText size={15} className="shrink-0" />
                <span className="truncate">{file.name}</span>
              </span>
            ) : (
              <span className="text-sm text-ink">
                <span className="font-semibold text-primary">
                  Click to upload
                </span>{" "}
                your resume
              </span>
            )}
            <span className="text-xs text-ink-secondary">
              {file ? "Click to choose a different file" : "PDF or DOCX"}
            </span>
            <input
              id="resume-file"
              type="file"
              accept=".pdf,.docx"
              disabled={isBusy}
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="sr-only"
            />
          </label>
        </div>

        <div>
          <label
            className="block text-sm font-medium mb-1.5 text-ink"
            htmlFor="jd"
          >
            Job description
          </label>
          <textarea
            id="jd"
            rows={8}
            disabled={isBusy}
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the full job description here..."
            className="w-full rounded-[0.625rem] border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary disabled:opacity-50"
          />
          <p className="text-xs text-ink-secondary mt-1">
            {jobDescription.trim().length < 30
              ? `${30 - jobDescription.trim().length} more characters needed`
              : "Looks good"}
          </p>
        </div>

        {error && <p className="text-sm text-danger">{error}</p>}

        <button
          type="submit"
          disabled={isBusy}
          className="btn-primary text-sm font-medium px-5 py-2.5 disabled:opacity-50 inline-flex items-center gap-2"
        >
          {isBusy && (
            <span className="h-3.5 w-3.5 border-2 border-surface/40 border-t-surface rounded-full animate-spin" />
          )}
          {stage === "uploading" && "Uploading resume..."}
          {stage === "analyzing" && "Analyzing against job description..."}
          {stage === "idle" && "Analyze my resume"}
        </button>
      </form>
    </div>
  );
}
