import Hero from "@/components/Hero";
import Card from "@/components/Card";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="mb-6 text-3xl font-bold text-slate-900">
          Core Features
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          <Card
            title="Bug Tracking"
            description="Report, assign, and track software bugs."
          />

          <Card
            title="Log Analysis"
            description="Identify recurring application errors."
          />

          <Card
            title="AI Assistant"
            description="Get AI-powered debugging suggestions."
          />
        </div>
      </section>
    </main>
  );
}