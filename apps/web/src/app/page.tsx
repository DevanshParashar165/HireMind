
export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <h1 className="text-2xl font-bold tracking-tight">
          Hire<span className="text-[var(--primary)]">Mind</span>
        </h1>

        <div className="flex items-center gap-6 text-sm text-[var(--foreground-secondary)]">
          <a
            href="#features"
            className="transition hover:text-[var(--primary)]"
          >
            Features
          </a>
          <a
            href="#about"
            className="transition hover:text-[var(--primary)]"
          >
            About
          </a>
          <a
            href="/jobs/recommended"
            className="rounded-lg bg-[var(--primary)] px-4 py-2 font-medium text-white transition hover:opacity-90"
          >
            Get Started
          </a>
        </div>
      </nav>

      <section className="mx-auto flex max-w-7xl flex-col items-center px-6 pb-24 pt-28 text-center">
        <span className="mb-6 rounded-full border border-[var(--primary)]/30 bg-[var(--primary-soft)] px-4 py-2 text-sm text-[var(--primary)]">
          Your AI-powered career companion
        </span>

        <h2 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
          Build Skills. Prepare Smarter.
          <span className="text-[var(--primary)]"> Get Hired.</span>
        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
          An intelligent platform to help developers improve their skills,
          prepare for interviews, track their progress, and build successful
          careers.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="/jobs/recommended"
            className="rounded-lg bg-[var(--primary)] px-6 py-3 font-semibold text-white transition hover:opacity-90"
          >
            Explore HireMind
          </a>

          <a
            href="#features"
            className="rounded-lg border border-[var(--border-strong)] px-6 py-3 font-semibold text-[var(--foreground)] transition hover:bg-[var(--surface-hover)]"
          >
            Learn More
          </a>
        </div>
      </section>

      <section
        id="features"
        className="mx-auto grid max-w-7xl gap-6 px-6 pb-24 md:grid-cols-3"
      >
        {[
          {
            title: "AI Career Assistant",
            description:
              "Get personalized career guidance and skill recommendations.",
          },
          {
            title: "Interview Preparation",
            description:
              "Prepare for technical interviews with structured practice.",
          },
          {
            title: "Developer Intelligence",
            description:
              "Track your learning, identify weaknesses, and measure progress.",
          },
        ].map((feature) => (
          <article
            key={feature.title}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 shadow-[var(--shadow-sm)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-md)]"
          >
            <h3 className="text-xl font-semibold text-[var(--foreground)]">
              {feature.title}
            </h3>
            <p className="mt-3 leading-7 text-[var(--muted)]">
              {feature.description}
            </p>
          </article>
        ))}
      </section>

      <footer className="border-t border-[var(--border)] py-6 text-center text-sm text-[var(--muted)]">
        © 2026 HireMind. Building better developer careers.
      </footer>
    </main>
  );
}
