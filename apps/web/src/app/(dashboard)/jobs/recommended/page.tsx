
export default function RecommendedJobsPage() {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm text-[var(--primary)]">
          Your career opportunities
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-[var(--foreground)] md:text-3xl">
          Recommended Jobs
        </h1>

        <p className="mt-2 text-sm text-[var(--muted)]">
          Discover opportunities matched with your skills, experience and career goals.
        </p>
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8">
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="mb-4 rounded-2xl bg-[var(--primary-soft)] p-4 text-[var(--primary)]">
            <span className="text-3xl">✦</span>
          </div>

          <h2 className="text-lg font-semibold text-[var(--foreground)]">
            Your next opportunity starts here
          </h2>

          <p className="mt-2 max-w-md text-sm leading-6 text-[var(--muted)]">
            We're preparing your personalized job recommendations.
            Your candidate profile will help us identify suitable opportunities.
          </p>
        </div>
      </div>
    </section>
  );
}
