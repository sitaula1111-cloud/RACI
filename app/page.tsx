import RaciMatrix from "./components/RaciMatrix";
import { RACI_DEFINITIONS } from "./lib/raci";

const TIPS = [
  {
    title: "One Accountable, always",
    body: "If two people are Accountable, no one really is. If zero are, no one will be when things go wrong.",
  },
  {
    title: "Responsible ≠ Accountable",
    body: "The doer and the owner can be the same person, but naming both roles keeps ownership explicit.",
  },
  {
    title: "Guard the Consulted list",
    body: "Every name you add there is a person whose sign-off you're waiting on. Keep it tight.",
  },
  {
    title: "Informed is a courtesy, not a gate",
    body: "Nobody in the Informed column should be able to block or slow down the work.",
  },
];

export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden bg-zinc-50 dark:bg-zinc-950">
      {/* ambient background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[-10rem] -z-10 flex justify-center blur-3xl"
      >
        <div className="h-[28rem] w-[56rem] bg-gradient-to-tr from-sky-400/30 via-violet-400/30 to-emerald-400/30 opacity-60 dark:from-sky-500/20 dark:via-violet-500/20 dark:to-emerald-500/20" />
      </div>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 py-16 sm:px-8 sm:py-24">
        {/* Hero */}
        <section className="flex flex-col items-center text-center">
          <span className="rounded-full border border-zinc-300/70 bg-white/60 px-3 py-1 text-xs font-medium tracking-wide text-zinc-600 backdrop-blur-sm dark:border-zinc-700/70 dark:bg-zinc-900/60 dark:text-zinc-400">
            Responsible · Accountable · Consulted · Informed
          </span>
          <h1 className="mt-6 max-w-2xl text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl dark:text-zinc-50">
            Know who owns{" "}
            <span className="bg-gradient-to-r from-sky-500 via-violet-500 to-emerald-500 bg-clip-text text-transparent">
              what
            </span>
            .
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            A RACI chart maps every task in a project to the people who do it,
            own it, advise on it, and need to know about it — so nothing
            falls through the cracks.
          </p>
          <a
            href="#matrix"
            className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-semibold text-white shadow-lg shadow-zinc-900/10 transition-transform hover:scale-[1.03] dark:bg-white dark:text-zinc-900"
          >
            Build a chart ↓
          </a>
        </section>

        {/* Definitions */}
        <section className="mt-24">
          <h2 className="text-center text-sm font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-500">
            The four roles
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {RACI_DEFINITIONS.map((def) => (
              <div
                key={def.letter}
                className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/70 p-6 shadow-sm backdrop-blur-sm transition-transform hover:-translate-y-0.5 dark:border-zinc-800 dark:bg-zinc-900/60"
              >
                <div
                  aria-hidden
                  className={`absolute -right-6 -top-6 h-24 w-24 rounded-full ${def.solid} opacity-10 transition-opacity group-hover:opacity-20`}
                />
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg font-bold text-white ${def.solid}`}
                  >
                    {def.letter}
                  </span>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                    {def.label}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {def.description}
                </p>
                <p
                  className={`mt-3 inline-block rounded-full px-2.5 py-1 text-xs font-medium ${def.soft}`}
                >
                  {def.guidance}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Tips */}
        <section className="mt-20">
          <h2 className="text-center text-sm font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-500">
            Rules of thumb
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            {TIPS.map((tip) => (
              <div key={tip.title} className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
                    {tip.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {tip.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive matrix */}
        <section id="matrix" className="mt-24 scroll-mt-8">
          <h2 className="text-center text-sm font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-500">
            Fill in your own chart
          </h2>
          <div className="mt-6">
            <RaciMatrix />
          </div>
        </section>

        <footer className="mt-24 border-t border-zinc-200 pt-8 text-center text-xs text-zinc-400 dark:border-zinc-800 dark:text-zinc-600">
          Built to help teams get clear on ownership before work starts.
        </footer>
      </main>
    </div>
  );
}
