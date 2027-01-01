export default function Login() {
  return (
    <main className="mx-auto max-w-md px-6 py-16">
      <section className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">
          Login
        </h1>

        <p className="mt-2 text-slate-600">
          Access your TracePilot workspace.
        </p>

        <label
          htmlFor="email"
          className="mt-6 block font-medium text-slate-900"
        >
          Email
        </label>

        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          className="mt-2 w-full rounded-lg border border-slate-300 p-3 text-slate-900"
        />

        <label
          htmlFor="password"
          className="mt-4 block font-medium text-slate-900"
        >
          Password
        </label>

        <input
          id="password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          className="mt-2 w-full rounded-lg border border-slate-300 p-3 text-slate-900"
        />

        <button
          type="button"
          disabled
          className="mt-6 w-full rounded-lg bg-slate-900 p-3 font-semibold text-white opacity-70"
        >
          Login
        </button>

        <p className="mt-4 text-sm text-slate-500">
          Authentication will be added in a later week.
        </p>
      </section>
    </main>
  );
}