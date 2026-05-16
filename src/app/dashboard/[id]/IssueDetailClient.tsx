"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Issue, IssueStatus } from "@/lib/types";

const STATUSES: IssueStatus[] = ["OPEN", "IN_PROGRESS", "RESOLVED", "WONT_FIX"];
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export default function IssueDetailClient({
  issue: initialIssue,
  accessToken,
}: {
  issue: Issue;
  accessToken: string;
}) {
  const router = useRouter();
  const [issue, setIssue] = useState(initialIssue);
  const [status, setStatus] = useState<IssueStatus>(initialIssue.status);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [message, setMessage] = useState("");

  async function handleStatusChange(newStatus: IssueStatus) {
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch(`${API_URL}/issues/${issue.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (res.ok) {
        setIssue(data.issue);
        setStatus(data.issue.status);
        setMessage("Status updated.");
      } else {
        setMessage(data.message ?? "Failed to update status.");
        setStatus(issue.status); // rollback
      }
    } catch {
      setMessage("Network error — try again.");
      setStatus(issue.status);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    setDeleting(true);
    setMessage("");
    try {
      const res = await fetch(`${API_URL}/issues/${issue.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (res.ok) {
        router.push("/dashboard");
        router.refresh();
      } else {
        const data = await res.json();
        setMessage(data.message ?? "Failed to delete.");
      }
    } catch {
      setMessage("Network error — try again.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      {/* Back link */}
      <button
        onClick={() => router.push("/dashboard")}
        className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline mb-4 inline-block"
      >
        &larr; Back to issues
      </button>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="min-w-0">
            <h1 className="text-lg font-bold text-gray-900 dark:text-white break-words">
              {issue.title}
            </h1>
            <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">
              #{issue.id} &middot; Reported{" "}
              {new Date(issue.createdAt).toLocaleString()}
            </p>
          </div>
          <span
            className={`shrink-0 px-2 py-0.5 rounded text-[10px] font-medium ${
              {
                OPEN: "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300",
                IN_PROGRESS:
                  "bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300",
                RESOLVED:
                  "bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300",
                WONT_FIX:
                  "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400",
              }[issue.status] ?? ""
            }`}
          >
            {issue.status}
          </span>
        </div>

        {/* Contact */}
        <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          <span className="font-medium">Contact:</span> {issue.contact}
        </div>

        {/* Body */}
        <div className="bg-gray-50 dark:bg-slate-900 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-800 dark:text-gray-200 whitespace-pre-wrap break-words">
            {issue.body}
          </p>
        </div>

        {/* Status dropdown */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Status:
          </label>
          <select
            value={status}
            onChange={(e) => {
              const v = e.target.value as IssueStatus;
              setStatus(v);
              handleStatusChange(v);
            }}
            disabled={saving}
            className="text-sm rounded-md border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-1.5 disabled:opacity-50"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {saving && (
            <span className="text-xs text-gray-400 animate-pulse">Saving…</span>
          )}
        </div>

        {/* Message */}
        {message && (
          <p
            className={`text-xs mb-3 ${
              message.includes("updated") || message.includes("deleted")
                ? "text-green-600 dark:text-green-400"
                : "text-red-600 dark:text-red-400"
            }`}
          >
            {message}
          </p>
        )}

        {/* Delete */}
        {!showDeleteConfirm ? (
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="text-xs px-3 py-1.5 rounded-md border border-red-300 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
          >
            Delete Issue
          </button>
        ) : (
          <div className="flex items-center gap-2 p-3 rounded-lg border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/30">
            <span className="text-xs text-red-700 dark:text-red-300 font-medium">
              Confirm delete?
            </span>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="text-xs px-2.5 py-1 rounded bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
            >
              {deleting ? "Deleting…" : "Yes, delete"}
            </button>
            <button
              onClick={() => setShowDeleteConfirm(false)}
              disabled={deleting}
              className="text-xs px-2.5 py-1 rounded border border-gray-300 dark:border-slate-600 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
