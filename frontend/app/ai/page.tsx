export default function AIAssistant() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-4xl font-bold text-slate-900">
        AI Debugging Assistant
      </h1>

      <p className="mt-3 text-lg text-slate-600">
        Analyze application logs and receive AI-powered
        debugging suggestions.
      </p>

      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <label
          htmlFor="logs"
          className="block text-lg font-semibold text-slate-900"
        >
          Application Logs
        </label>

        <textarea
          id="logs"
          rows={8}
          placeholder="Paste your application logs here..."
          className="mt-3 w-full rounded-lg border border-slate-300 p-4 text-slate-900"
        />

        <button
          type="button"
          disabled
          className="mt-4 rounded-lg bg-slate-900 px-6 py-3 font-semibold text-white opacity-70"
        >
          Analyze Logs
        </button>

        <p className="mt-2 text-sm text-slate-500">
          AI integration will be added in a later week.
        </p>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-slate-900">
          Analysis Results
        </h2>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="font-semibold text-slate-900">
            Error Summary
          </h3>
          <p className="mt-2 text-slate-600">
            A summary of the error will appear here.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="font-semibold text-slate-900">
            Possible Causes
          </h3>
          <p className="mt-2 text-slate-600">
            Potential causes will appear here.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="font-semibold text-slate-900">
            Suggested Debugging Steps
          </h3>
          <p className="mt-2 text-slate-600">
            Recommended debugging steps will appear here.
          </p>
        </div>
      </section>
    </main>
  );
}