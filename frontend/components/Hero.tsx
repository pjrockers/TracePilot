import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-slate-100 px-6 py-20 text-center">
      <h1 className="text-4xl font-bold text-slate-900 md:text-5xl">
        Debug smarter with TracePilot
      </h1>

      <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
        Track bugs, analyze logs, and investigate errors
        with AI-powered debugging suggestions.
      </p>

      <Link
        href="/dashboard"
        className="mt-8 inline-block rounded-lg bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-700"
      >
        Go to Dashboard
      </Link>
    </section>
  );
}