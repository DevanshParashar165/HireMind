
export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <h1 className="text-2xl font-bold tracking-tight">
          Hire<span className="text-indigo-400">Mind</span>
        </h1>

        <div className="flex items-center gap-6 text-sm text-zinc-300">
          <a href="#features" className="hover:text-white">
            Features
          </a>
          <a href="#about" className="hover:text-white">
            About
          </a>
          <button className="rounded-lg bg-indigo-500 px-4 py-2 font-medium text-white hover:bg-indigo-600">
            Get Started
          </button>
        </div>
      </nav>

      <section className="mx-auto flex max-w-7xl flex-col items-center px-6 pb-24 pt-28 text-center">
        <span className="mb-6 rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-2 text-sm text-indigo-300">
          Your AI-powered career companion
        </span>

        <h2 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
          Build Skills. Prepare Smarter.
          <span className="text-indigo-400"> Get Hired.</span>
        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
          An intelligent platform to help developers improve their skills,
          prepare for interviews, track their progress, and build successful
          careers.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button className="rounded-lg bg-indigo-500 px-6 py-3 font-semibold hover:bg-indigo-600">
            Explore HireMind
          </button>

          <button className="rounded-lg border border-zinc-700 px-6 py-3 font-semibold hover:bg-zinc-900">
            Learn More
          </button>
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
            className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-7"
          >
            <h3 className="text-xl font-semibold">{feature.title}</h3>
            <p className="mt-3 leading-7 text-zinc-400">
              {feature.description}
            </p>
          </article>
        ))}
      </section>

      <footer className="border-t border-zinc-800 py-6 text-center text-sm text-zinc-500">
        © 2026 HireMind. Building better developer careers.
      </footer>
    </main>
  );
}
