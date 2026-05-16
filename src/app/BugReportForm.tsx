"use client";

import { FormEvent, useRef, useState } from "react";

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

export default function BugReportForm() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [contact, setContact] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldError[]>([]);
  const [serverMessage, setServerMessage] = useState("");
  const [submittedIssue, setSubmittedIssue] = useState<
    IssueResponse["issue"] | null
  >(null);

  const titleRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

  function getFieldError(field: string): string | undefined {
    return fieldErrors.find((e) => e.path === field)?.message;
  }

  function focusFirstError(errors: FieldError[]) {
    const refMap: Record<string, React.RefObject<HTMLElement | null>> = {
      title: titleRef as React.RefObject<HTMLElement | null>,
      body: bodyRef as React.RefObject<HTMLElement | null>,
      contact: contactRef as React.RefObject<HTMLElement | null>,
    };
    for (const err of errors) {
      const ref = refMap[err.path];
      if (ref?.current) {
        ref.current.focus();
        return;
      }
    }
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
        setTimeout(() => focusFirstError(data.details!), 0);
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
              ref={titleRef}
              id="title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={status === "submitting"}
              className={inputClass("title")}
              placeholder="e.g. Broken search"
              aria-describedby={
                getFieldError("title") ? "title-error" : undefined
              }
              aria-invalid={!!getFieldError("title")}
            />
            {getFieldError("title") && (
              <p
                id="title-error"
                className="mt-1 text-xs text-red-600 dark:text-red-400"
                role="alert"
              >
                {getFieldError("title")}
              </p>
            )}

            {/* Body */}
            <label htmlFor="body" className={`${labelClass} mt-3`}>
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              ref={bodyRef}
              id="body"
              required
              rows={3}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              disabled={status === "submitting"}
              className={inputClass("body") + " resize-none"}
              placeholder="What happened? What did you expect? Steps to reproduce…"
              aria-describedby={
                getFieldError("body") ? "body-error" : undefined
              }
              aria-invalid={!!getFieldError("body")}
            />
            {getFieldError("body") && (
              <p
                id="body-error"
                className="mt-1 text-xs text-red-600 dark:text-red-400"
                role="alert"
              >
                {getFieldError("body")}
              </p>
            )}

            {/* Contact */}
            <label htmlFor="contact" className={`${labelClass} mt-3`}>
              Contact <span className="text-red-500">*</span>
            </label>
            <input
              ref={contactRef}
              id="contact"
              type="email"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              disabled={status === "submitting"}
              className={inputClass("contact")}
              placeholder="you@example.com"
              aria-describedby={
                getFieldError("contact") ? "contact-error" : undefined
              }
              aria-invalid={!!getFieldError("contact")}
            />
            {getFieldError("contact") && (
              <p
                id="contact-error"
                className="mt-1 text-xs text-red-600 dark:text-red-400"
                role="alert"
              >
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
  );
}
