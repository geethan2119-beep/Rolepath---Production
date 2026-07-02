export default function ProfilePage() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-10">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Identity layer
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">Profile</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Production profile editor will read and write to `profiles`, `profile_experiences`,
          `profile_education`, `profile_projects`, `profile_publications`, and `profile_links`.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold">Authenticated editor</h2>
          <p className="mt-2 text-sm text-slate-600">
            Auto-save forms, optimistic updates, and publish controls.
          </p>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold">Hiring manager preview</h2>
          <p className="mt-2 text-sm text-slate-600">
            Preview parity with the public route before a user toggles publish.
          </p>
        </section>
      </div>
    </main>
  );
}
