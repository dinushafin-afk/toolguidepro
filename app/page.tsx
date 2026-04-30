export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto max-w-5xl px-6 py-20">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-400">
          ToolGuidePro
        </p>

        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          Find the best AI tools, software, and online services before you spend money.
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-slate-300">
          Simple guides, comparisons, and reviews to help freelancers, small businesses,
          students, and creators choose useful digital tools.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#guides"
            className="rounded-xl bg-blue-500 px-6 py-3 text-center font-semibold text-white hover:bg-blue-400"
          >
            Read guides
          </a>
          <a
            href="#about"
            className="rounded-xl border border-slate-700 px-6 py-3 text-center font-semibold text-slate-200 hover:bg-slate-900"
          >
            About the site
          </a>
        </div>
      </section>

      <section id="guides" className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="text-3xl font-bold">Latest Guides</h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <article className="rounded-2xl bg-slate-900 p-6">
            <h3 className="text-xl font-semibold">Best AI Writing Tools</h3>
            <p className="mt-3 text-slate-400">
              A beginner-friendly guide to choosing AI writing tools for blogs, emails,
              and business content.
            </p>
          </article>

          <article className="rounded-2xl bg-slate-900 p-6">
            <h3 className="text-xl font-semibold">Best Website Builders</h3>
            <p className="mt-3 text-slate-400">
              Compare affordable tools to build a website without hiring a developer.
            </p>
          </article>

          <article className="rounded-2xl bg-slate-900 p-6">
            <h3 className="text-xl font-semibold">Best Automation Tools</h3>
            <p className="mt-3 text-slate-400">
              Learn which tools can automate research, writing, posting, and SEO tasks.
            </p>
          </article>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-3xl font-bold">About ToolGuidePro</h2>
        <p className="mt-4 max-w-3xl text-slate-300">
          ToolGuidePro helps readers understand software tools in simple English.
          We focus on practical use cases, pricing, pros and cons, and beginner-friendly
          recommendations.
        </p>
      </section>

      <footer className="border-t border-slate-800 px-6 py-8 text-center text-sm text-slate-500">
        © 2026 ToolGuidePro. All rights reserved.
      </footer>
    </main>
  );
}
