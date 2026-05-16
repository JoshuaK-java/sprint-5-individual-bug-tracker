import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { notFound } from "next/navigation";
import IssueDetailClient from "./IssueDetailClient";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

async function getIssue(accessToken: string, id: string) {
  const res = await fetch(`${API_URL}/issues/${id}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json();
}

export default async function IssueDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const session = await getServerSession(authOptions);
  const accessToken = session?.accessToken!;
  const data = await getIssue(accessToken, params.id);

  if (!data?.issue) notFound();

  return <IssueDetailClient issue={data.issue} accessToken={accessToken} />;
}
