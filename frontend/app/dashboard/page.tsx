import Card from "@/components/Card";

export default function Dashboard() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-4xl font-bold text-slate-900">
        Dashboard
      </h1>

      <p className="mt-2 text-lg text-slate-600">
        View your project issues and debugging progress.
      </p>

      <section className="mt-8 grid gap-6 md:grid-cols-3">
        <Card
          title="Total Bugs"
          description="12 issues"
        />

        <Card
          title="Open Issues"
          description="7 issues"
        />

        <Card
          title="Resolved Issues"
          description="5 issues"
        />
      </section>

      <section className="mt-10 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-2xl font-semibold text-slate-900">
          Recent Issues
        </h2>

        <div className="mt-4 space-y-3">
          <div className="rounded-lg bg-slate-100 p-4 text-slate-900">
            Login error — High priority
          </div>

          <div className="rounded-lg bg-slate-100 p-4 text-slate-900">
            API timeout — Medium priority
          </div>

          <div className="rounded-lg bg-slate-100 p-4 text-slate-900">
            Layout issue — Low priority
          </div>
        </div>
      </section>

      <p className="mt-4 text-sm text-slate-500">
        Sample data for the frontend prototype.
      </p>
    </main>
  );
}