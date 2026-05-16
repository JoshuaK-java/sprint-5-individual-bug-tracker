"use client";

import { Suspense, useEffect } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";

function SignInContent() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  useEffect(() => {
    signIn("auth2", { callbackUrl: "/dashboard" });
  }, []);

  if (error) {
    return (
      <div className="text-center p-8 rounded-xl bg-white dark:bg-slate-800 shadow-sm border max-w-sm">
        <p className="text-red-600 dark:text-red-400 font-medium mb-2">
          Sign-in failed
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          {error === "OAuthCallback"
            ? "The authorization server rejected the sign-in. Your account may not have access to this Group 4 dashboard."
            : "An unexpected error occurred during sign-in."}
        </p>
        <button
          onClick={() => signIn("auth2", { callbackUrl: "/dashboard" })}
          className="text-sm px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <p className="text-gray-500 dark:text-gray-400 text-sm">
      Redirecting to Auth²…
    </p>
  );
}

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900">
      <Suspense
        fallback={
          <p className="text-gray-500 dark:text-gray-400 text-sm">Loading…</p>
        }
      >
        <SignInContent />
      </Suspense>
    </div>
  );
}
