type PublicProfilePageProps = {
  params: Promise<{ slug: string }>;
};

export default async function PublicProfilePage({ params }: PublicProfilePageProps) {
  const { slug } = await params;

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-12">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Public profile
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">{slug}</h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          This route is the production replacement for the prototype query-param public profile.
          It should render only approved published fields and remain accessible without
          authentication.
        </p>
      </div>
    </main>
  );
}
