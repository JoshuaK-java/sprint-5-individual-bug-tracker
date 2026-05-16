import ServerHeader from "@/components/ServerHeader";
import BugReportForm from "./BugReportForm";

export default function Home() {
  return (
    <>
      <ServerHeader />
      <BugReportForm />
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
