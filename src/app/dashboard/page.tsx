import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import IssueListClient from "./IssueListClient";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

async function getIssues(accessToken: string, params: URLSearchParams) {
  const res = await fetch(`${API_URL}/issues?${params.toString()}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  });
  return res.json();
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const session = await getServerSession(authOptions);
  const accessToken = session?.accessToken!;

  // status can be single string or array (from ?status=A&status=B)
  const rawStatus = searchParams.status;
  const statuses: string[] = rawStatus
    ? (Array.isArray(rawStatus) ? rawStatus : [rawStatus]).filter(Boolean)
    : [];

  const page = (searchParams.page as string) ?? "1";
  const sortBy = (searchParams.sortBy as string) ?? "createdAt";
  const sortOrder = (searchParams.sortOrder as string) ?? "desc";

  // Build URLSearchParams with multiple status values
  const q = new URLSearchParams();
  q.set("page", page);
  q.set("limit", "20");
  q.set("sortBy", sortBy);
  q.set("sortOrder", sortOrder);
  for (const s of statuses) {
    q.append("status", s);
  }

  const data = await getIssues(accessToken, q);

  // Build a stable key from current selections
  const key = `${statuses.join(",") || "all"}-${sortBy}-${sortOrder}-${page}`;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <IssueListClient
        key={key}
        initialData={data}
        currentStatuses={statuses}
        currentSortBy={sortBy}
        currentSortOrder={sortOrder}
      />
    </div>
  );
}
