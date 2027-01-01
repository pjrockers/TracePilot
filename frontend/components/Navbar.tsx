import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 border-b bg-white px-6 py-4 text-slate-900">

      <Link href="/" className="text-2xl font-bold">
        TracePilot
      </Link>

      <div className="flex items-center gap-4">
        <Link href="/">Home</Link>

        <Link href="/dashboard">Dashboard</Link>

        <Link href="/ai">AI Assistant</Link>

        <Link
          href="/login"
          className="rounded-full bg-slate-200 px-3 py-2"
          aria-label="Open login"
        >
          P
        </Link>
      </div>

    </nav>
  );
}