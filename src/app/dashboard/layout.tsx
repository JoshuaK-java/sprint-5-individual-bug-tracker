import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { hasRoleAtLeast } from "@/lib/types";
import ServerHeader from "@/components/ServerHeader";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

async function getBeRole(accessToken: string): Promise<string | null> {
  try {
    const res = await fetch(`${API_URL}/api/users/me`, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.user?.role ?? null;
  } catch {
    return null;
  }
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  // Unauthenticated — redirect to sign-in
  if (!session?.accessToken) {
    redirect("/auth/signin");
  }

  // Fetch the real role from your BE — Auth² tokens always carry role=User
  const beRole = await getBeRole(session.accessToken);
  const effectiveRole = beRole ?? session.user?.role;

  // Authenticated but not Admin+ — show "insufficient permissions" page
  if (!hasRoleAtLeast(effectiveRole, "Admin")) {
    return (
      <>
        <ServerHeader />
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="text-center max-w-md">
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
                  d="M12 15v2m0 0v2m0-2h2m-2 0H10m9.364-6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
              Access Denied
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Your role is{" "}
              <span className="font-mono text-indigo-600 dark:text-indigo-400">
                {effectiveRole ?? "User"}
              </span>
              . The triage dashboard requires Admin or above. Use Postman or
              Prisma Studio to manage your role.
            </p>
          </div>
        </main>
        <footer className="border-t border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 shrink-0">
          <div className="max-w-4xl mx-auto px-4 py-2.5 text-[11px] text-gray-400 dark:text-gray-500">
            Group 4 &mdash; TCSS 460, Spring 2026
          </div>
        </footer>
      </>
    );
  }

  return (
    <>
      <ServerHeader />
      <main className="flex-1 overflow-y-auto">{children}</main>
      <footer className="border-t border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 shrink-0">
        <div className="max-w-4xl mx-auto px-4 py-2.5 flex items-center justify-between text-[11px] text-gray-400 dark:text-gray-500">
          <p>Group 4 &mdash; TCSS 460, Spring 2026</p>
          <a
            href="https://group-project-backend-group-4.onrender.com"
            className="underline hover:text-gray-600 dark:hover:text-gray-300"
          >
            Group 4 API
          </a>
        </div>
      </footer>
    </>
  );
}
