export default function MatchesPage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-10">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        Recommendations
      </p>
      <h1 className="text-3xl font-semibold tracking-tight">Matches</h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        This route will page through `recommendations` joined to `jobs`, with server-side filters
        for sort mode, visa support, seniority, and minimum score.
      </p>
    </main>
  );
}
