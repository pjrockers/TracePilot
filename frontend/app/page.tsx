import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 p-10 text-slate-900">
      <h1 className="text-4xl font-bold">
        Welcome to TracePilot
      </h1>

      <p className="mt-4 text-lg text-slate-600">
        AI-powered bug tracking and log analysis.
      </p>
    </main>
  );
}