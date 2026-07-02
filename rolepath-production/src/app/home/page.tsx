export default function HomePage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-10">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Overview</p>
      <h1 className="text-3xl font-semibold tracking-tight">Home</h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        The production dashboard will aggregate recommendation counts, pipeline state, saved jobs,
        and weekly goals from server-side APIs instead of browser `localStorage`.
      </p>
    </main>
  );
}
