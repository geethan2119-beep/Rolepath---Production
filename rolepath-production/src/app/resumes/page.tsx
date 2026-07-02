export default function ResumesPage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-10">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Documents</p>
      <h1 className="text-3xl font-semibold tracking-tight">Resumes</h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        Resume management will upload to object storage, queue parsing, and store normalized
        extraction results for recommendations and future reprocessing.
      </p>
    </main>
  );
}
