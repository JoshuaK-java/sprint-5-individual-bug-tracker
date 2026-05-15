"use client";

import { FormEvent, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

interface FieldError {
  path: string;
  message: string;
}

interface IssueResponse {
  message: string;
  issue?: {
    id: number;
    title: string;
    body: string;
    contact: string;
    status: string;
    createdAt: string;
    updatedAt: string;
  };
  details?: FieldError[];
}

type FormStatus =
  | "idle"
  | "submitting"
  | "success"
  | "validation-error"
  | "network-error";

export default function Home() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [contact, setContact] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldError[]>([]);
  const [serverMessage, setServerMessage] = useState("");
  const [submittedIssue, setSubmittedIssue] = useState<
    IssueResponse["issue"] | null
  >(null);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

  function getFieldError(field: string): string | undefined {
    return fieldErrors.find((e) => e.path === field)?.message;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFieldErrors([]);
    setServerMessage("");

    try {
      const res = await fetch(`${apiUrl}/issues`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          body: body.trim(),
          contact: contact.trim(),
        }),
      });

      const data: IssueResponse = await res.json();

      if (res.ok) {
        setStatus("success");
        setSubmittedIssue(data.issue ?? null);
        setTitle("");
        setBody("");
        setContact("");
      } else if (res.status === 400 && data.details) {
        setStatus("validation-error");
        setFieldErrors(data.details);
      } else {
        setStatus("network-error");
        setServerMessage(
          data.message ||
            `Unexpected error (HTTP ${res.status}). Please try again.`,
        );
      }
    } catch {
      setStatus("network-error");
      setServerMessage(
        "Unable to reach the server. The API may be down or there is a network issue. Your report has not been submitted — please try again in a moment.",
      );
    }
  }

  function handleRetry() {
    setStatus("idle");
  }

  function handleFileAnother() {
    setStatus("idle");
    setSubmittedIssue(null);
  }

  const inputClass = (field: string) =>
    `w-full rounded-lg border px-3 py-2 text-sm outline-none transition-colors focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-slate-800 dark:text-gray-100 ${
      getFieldError(field)
        ? "border-red-400 bg-red-50 dark:bg-red-950 dark:border-red-500"
        : "border-gray-300 dark:border-slate-600"
    }`;

  const labelClass =
    "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";

  return (
    <>
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 shrink-0">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {/* Bug icon */}
            <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01M12 3c-1.1 0-2 .9-2 2 0 .74.4 1.38 1 1.72V8h2V6.72c.6-.34 1-.98 1-1.72 0-1.1-.9-2-2-2zm-7 8c0 3.87 3.13 7 7 7s7-3.13 7-7-3.13-7-7-7-7 3.13-7 7z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900 dark:text-white tracking-tight leading-tight">
                Group 4 Bug Tracker
              </h1>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-tight">
                TCSS 460 &middot; Spring 2026 &middot; No account required
              </p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main — fills remaining space, no scroll */}
      <main className="flex-1 overflow-hidden flex items-center justify-center px-4 relative">
        {/* Kermit background — full cover grid */}
        <div
          className="absolute inset-0 pointer-events-none hidden dark:grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 select-none overflow-hidden opacity-[0.09]"
          style={{ gridAutoRows: "1fr" }}
        >
          {(() => {
            const imgs = [
              "kermit.jpeg",
              "kermit2.jpg",
              "kermit3.jpeg",
              "kermit4.jpg",
              "kermit5.jpg",
              "kermit6.jpg",
              "kermit7.jpg",
            ];
            const tiles: string[] = [];
            for (let i = 0; i < 80; i++) tiles.push(imgs[i % imgs.length]);
            return tiles.map((img, i) => (
              <img
                key={i}
                src={`/res/${img}`}
                alt=""
                className="w-full h-full object-cover"
              />
            ));
          })()}
        </div>

        <div className="w-full max-w-lg relative z-10">
          {/* Success state */}
          {status === "success" && (
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-green-200 dark:border-green-800 p-6 text-center">
              <div className="mx-auto w-12 h-12 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mb-3">
                <svg
                  className="w-6 h-6 text-green-600 dark:text-green-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                Issue Submitted
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Thank you! Your report has been received
                {submittedIssue ? (
                  <span className="font-mono text-indigo-600 dark:text-indigo-400">
                    {" "}
                    (Issue #{submittedIssue.id})
                  </span>
                ) : (
                  ""
                )}
                .
              </p>
              <button
                onClick={handleFileAnother}
                className="inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
              >
                Report Another Issue
              </button>
            </div>
          )}

          {/* Network error state */}
          {status === "network-error" && (
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-red-200 dark:border-red-800 p-6 text-center mb-4">
              <div className="mx-auto w-12 h-12 bg-red-100 dark:bg-red-900/50 rounded-full flex items-center justify-center mb-3">
                <svg
                  className="w-6 h-6 text-red-600 dark:text-red-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                Submission Failed
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                {serverMessage}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mb-4">
                Your form data is preserved — retry without re-typing.
              </p>
              <button
                onClick={handleRetry}
                className="inline-flex items-center gap-2 bg-red-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
              >
                Dismiss &amp; Retry
              </button>
            </div>
          )}

          {/* Form */}
          {status !== "success" && (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-5"
            >
              <h2 className="text-base font-bold text-gray-900 dark:text-white mb-4">
                File a Bug Report
              </h2>

              {/* Title */}
              <label htmlFor="title" className={labelClass}>
                Title <span className="text-red-500">*</span>
              </label>
              <input
                id="title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={status === "submitting"}
                className={inputClass("title")}
                placeholder="e.g. Broken search"
              />
              {getFieldError("title") && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {getFieldError("title")}
                </p>
              )}

              {/* Body */}
              <label htmlFor="body" className={`${labelClass} mt-3`}>
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                id="body"
                required
                rows={3}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                disabled={status === "submitting"}
                className={inputClass("body") + " resize-none"}
                placeholder="What happened? What did you expect? Steps to reproduce…"
              />
              {getFieldError("body") && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {getFieldError("body")}
                </p>
              )}

              {/* Contact */}
              <label htmlFor="contact" className={`${labelClass} mt-3`}>
                Contact <span className="text-red-500">*</span>
              </label>
              <input
                id="contact"
                type="email"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                disabled={status === "submitting"}
                className={inputClass("contact")}
                placeholder="you@example.com"
              />
              {getFieldError("contact") && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {getFieldError("contact")}
                </p>
              )}

              {/* Submit */}
              <div className="mt-5 flex items-center gap-3">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-sm"
                >
                  {status === "submitting" ? (
                    <>
                      <svg
                        className="animate-spin w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Submitting…
                    </>
                  ) : (
                    "Submit Report"
                  )}
                </button>
                <p className="text-[11px] text-gray-400 dark:text-gray-500 leading-tight">
                  All fields required. Contact info is only used for follow-up.
                </p>
              </div>
            </form>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 shrink-0">
        <div className="max-w-3xl mx-auto px-4 py-2.5 flex items-center justify-between text-[11px] text-gray-400 dark:text-gray-500">
          <p>Group 4 &mdash; TCSS 460, Spring 2026</p>
          <p>
            Powered by{" "}
            <a
              href="https://group-project-backend-group-4.onrender.com"
              className="underline hover:text-gray-600 dark:hover:text-gray-300"
            >
              Group 4 API
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
