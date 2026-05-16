import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { hasRoleAtLeast } from "@/lib/types";
import SignInButton from "./SignInButton";
import ThemeToggle from "./ThemeToggle";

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

export default async function ServerHeader() {
  const session = await getServerSession(authOptions);
  const accessToken = session?.accessToken;

  // Fetch real role from BE — Auth² tokens always carry role=User
  let role: string | null = null;
  if (accessToken) {
    role = await getBeRole(accessToken);
  }

  const isAdmin = hasRoleAtLeast(role ?? undefined, "Admin");

  return (
    <header className="bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 shrink-0">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <a
            href="/"
            className="flex items-center gap-2.5 hover:opacity-80 transition-opacity"
          >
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
                TCSS 460 &middot; Spring 2026
                {role ? (
                  <span className="ml-1 px-1 py-0.5 rounded text-[9px] bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 font-medium">
                    {role}
                  </span>
                ) : (
                  " &middot; No account required"
                )}
              </p>
            </div>
          </a>
        </div>
        <div className="flex items-center gap-2">
          {isAdmin && (
            <a
              href="/dashboard"
              className="text-xs px-2.5 py-1.5 rounded-md bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors font-medium"
            >
              Dashboard
            </a>
          )}
          <SignInButton />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
