"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { IssueListResponse, Issue } from "@/lib/types";

const STATUS_FILTERS = ["OPEN", "IN_PROGRESS", "RESOLVED", "WONT_FIX"] as const;
const STATUS_COLORS: Record<string, string> = {
  OPEN: "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300",
  IN_PROGRESS:
    "bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300",
  RESOLVED:
    "bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300",
  WONT_FIX: "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400",
};

function buildQuery(
  statuses: string[],
  sortBy: string,
  sortOrder: string,
  extra: Record<string, string> = {},
): string {
  const q = new URLSearchParams();
  for (const s of statuses) {
    q.append("status", s);
  }
  q.set("sortBy", sortBy);
  q.set("sortOrder", sortOrder);
  for (const [k, v] of Object.entries(extra)) {
    if (v) q.set(k, v);
  }
  return q.toString();
}

export default function IssueListClient({
  initialData,
  currentStatuses,
  currentSortBy,
  currentSortOrder,
}: {
  initialData: IssueListResponse;
  currentStatuses: string[];
  currentSortBy: string;
  currentSortOrder: string;
}) {
  const router = useRouter();

  // Local state for checkbox UI (derived from URL props on mount)
  const [checkedStatuses, setCheckedStatuses] = useState<Set<string>>(
    new Set(currentStatuses),
  );

  const sortBy = currentSortBy;
  const sortOrder = currentSortOrder;

  const issues: Issue[] = initialData?.issues ?? [];
  const pagination = initialData?.pagination;
  const page = pagination?.page ?? 1;

  function toggleStatus(status: string) {
    const next = new Set(checkedStatuses);
    if (next.has(status)) {
      next.delete(status);
    } else {
      next.add(status);
    }
    setCheckedStatuses(next);
    router.push(
      `/dashboard?${buildQuery(Array.from(next), sortBy, sortOrder)}`,
    );
  }

  function clearFilters() {
    setCheckedStatuses(new Set());
    router.push(`/dashboard?sortBy=${sortBy}&sortOrder=${sortOrder}`);
  }

  function handleSortChange(value: string) {
    const [by, order] = value.split(":");
    router.push(`/dashboard?${buildQuery(currentStatuses, by, order)}`);
  }

  function goToPage(p: number) {
    router.push(
      `/dashboard?${buildQuery(currentStatuses, sortBy, sortOrder, { page: String(p) })}`,
    );
  }

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mr-auto">
          Issues
          {pagination && (
            <span className="ml-2 text-sm font-normal text-gray-500">
              ({pagination.total})
            </span>
          )}
        </h2>

        {/* Multi-status checkboxes */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            Status:
          </span>
          {STATUS_FILTERS.map((s) => (
            <label
              key={s}
              className={`inline-flex items-center gap-1 text-[10px] px-2 py-1 rounded cursor-pointer border transition-colors ${
                checkedStatuses.has(s)
                  ? "border-indigo-300 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300"
                  : "border-gray-300 dark:border-slate-600 text-gray-500 dark:text-gray-400 hover:border-gray-400 dark:hover:border-slate-500"
              }`}
            >
              <input
                type="checkbox"
                checked={checkedStatuses.has(s)}
                onChange={() => toggleStatus(s)}
                className="sr-only"
              />
              {s}
            </label>
          ))}
          {checkedStatuses.size > 0 && (
            <button
              onClick={clearFilters}
              className="text-[10px] text-red-500 dark:text-red-400 hover:underline ml-1"
            >
              Clear
            </button>
          )}
        </div>

        {/* Sort */}
        <label className="text-xs text-gray-500 dark:text-gray-400">
          Sort
          <select
            value={`${sortBy}:${sortOrder}`}
            onChange={(e) => handleSortChange(e.target.value)}
            className="ml-1 text-xs rounded-md border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-2 py-1"
          >
            <option value="createdAt:desc">Newest</option>
            <option value="createdAt:asc">Oldest</option>
            <option value="title:asc">Title A–Z</option>
            <option value="title:desc">Title Z–A</option>
            <option value="status:asc">Status A–Z</option>
            <option value="status:desc">Status Z–A</option>
          </select>
        </label>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-slate-700/50 text-left">
            <tr>
              <th className="px-4 py-2.5 font-medium text-gray-600 dark:text-gray-300 w-16">
                #
              </th>
              <th className="px-4 py-2.5 font-medium text-gray-600 dark:text-gray-300">
                Title
              </th>
              <th className="px-4 py-2.5 font-medium text-gray-600 dark:text-gray-300">
                Status
              </th>
              <th className="px-4 py-2.5 font-medium text-gray-600 dark:text-gray-300 hidden sm:table-cell">
                Contact
              </th>
              <th className="px-4 py-2.5 font-medium text-gray-600 dark:text-gray-300 hidden md:table-cell">
                Created
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
            {issues.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-8 text-center text-gray-400 dark:text-gray-500"
                >
                  No issues found.
                </td>
              </tr>
            ) : (
              issues.map((issue) => (
                <tr
                  key={issue.id}
                  className="hover:bg-gray-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors"
                  onClick={() => router.push(`/dashboard/${issue.id}`)}
                >
                  <td className="px-4 py-2.5 font-mono text-gray-400">
                    {issue.id}
                  </td>
                  <td className="px-4 py-2.5 font-medium text-gray-900 dark:text-white truncate max-w-[200px]">
                    {issue.title}
                  </td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-[10px] font-medium ${
                        STATUS_COLORS[issue.status] ?? ""
                      }`}
                    >
                      {issue.status}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-gray-500 dark:text-gray-400 hidden sm:table-cell">
                    {issue.contact}
                  </td>
                  <td className="px-4 py-2.5 text-gray-400 dark:text-gray-500 text-xs hidden md:table-cell">
                    {new Date(issue.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-center gap-1 mt-4 text-xs">
          <button
            onClick={() => goToPage(page - 1)}
            disabled={page <= 1}
            className="px-2 py-1 rounded border border-gray-300 dark:border-slate-600 disabled:opacity-40"
          >
            Prev
          </button>
          <span className="px-2 text-gray-500 dark:text-gray-400">
            Page {page} of {pagination.totalPages}
          </span>
          <button
            onClick={() => goToPage(page + 1)}
            disabled={page >= pagination.totalPages}
            className="px-2 py-1 rounded border border-gray-300 dark:border-slate-600 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
