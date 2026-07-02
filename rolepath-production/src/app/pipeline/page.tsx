export default function PipelinePage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-10">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Job tracker</p>
      <h1 className="text-3xl font-semibold tracking-tight">Pipeline</h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        Applications move through a typed state machine backed by the `applications` table and
        auditable status updates.
      </p>
    </main>
  );
}
