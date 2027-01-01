import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-100 px-6 py-8 text-center">
      <h2 className="text-xl font-bold text-slate-900">
        TracePilot
      </h2>

      <div className="mt-4 flex flex-wrap justify-center gap-6 text-sm text-slate-600">
        <Link href="/" className="hover:text-slate-900">
          Home
        </Link>

        <Link href="/dashboard" className="hover:text-slate-900">
          Dashboard
        </Link>

        <a
          href="https://github.com/pjrockers/TracePilot"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-slate-900"
        >
          GitHub
        </a>
      </div>

      <p className="mt-6 text-sm text-slate-500">
        © 2026 TracePilot. All rights reserved.
      </p>
    </footer>
  );
}