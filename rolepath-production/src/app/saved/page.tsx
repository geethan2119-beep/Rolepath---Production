export default function SavedPage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-10">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Shortlist</p>
      <h1 className="text-3xl font-semibold tracking-tight">Saved</h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        Saved jobs and excitement ratings are normalized into `saved_jobs` rather than being mixed
        into the recommendation feed state.
      </p>
    </main>
  );
}
