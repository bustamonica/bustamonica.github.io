import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  GraduationCap,
  Mail,
  Terminal,
} from 'lucide-react';
import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { SandboxWidget } from './components/SandboxWidget';
import {
  EXPERIENCE,
  FOCUS_AREAS,
  METRICS,
  PROFILE,
  PROJECTS,
} from './data/profile';

export function App() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div id="top" className="min-h-screen">
      <Navbar />

      <main className="mx-auto max-w-4xl px-6 pb-24">
        {/* Hero */}
        <section className="relative pt-16 pb-14 sm:pt-24 sm:pb-20">
          <div className="hairline-grid pointer-events-none absolute inset-x-0 top-6 -z-10 h-64 rounded-3xl opacity-70" />

          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/90 bg-white/80 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-zinc-600 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {PROFILE.role}
          </div>

          <h1 className="mt-6 font-serif text-5xl leading-[1.04] tracking-tight text-zinc-950 sm:text-7xl dark:text-zinc-50">
            {PROFILE.name}
          </h1>

          <p className="mt-5 max-w-2xl text-xl leading-relaxed font-normal text-zinc-800 sm:text-2xl dark:text-zinc-200">
            {PROFILE.headline}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {PROFILE.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-50 transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300"
            >
              <Github className="h-4 w-4" />
              github.com/{PROFILE.githubHandle}
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300/90 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
            >
              <Mail className="h-4 w-4" />
              Email me
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 font-mono text-xs text-zinc-500 transition-colors hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  Copied {PROFILE.email}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  {PROFILE.email}
                </>
              )}
            </button>
          </div>

          {/* Metrics Strip */}
          <div className="mt-14 grid grid-cols-2 gap-4 border-y border-zinc-200/90 py-7 sm:grid-cols-4 dark:border-zinc-800/90">
            {METRICS.map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="font-mono text-2xl font-medium tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
                  {item.value}
                </p>
                <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                  {item.label}
                </p>
                <p className="text-[11px] leading-snug text-zinc-600 dark:text-zinc-400">
                  {item.context}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="scroll-mt-24 py-12">
          <div className="flex items-baseline justify-between border-b border-zinc-200/80 pb-4 dark:border-zinc-800/80">
            <h2 className="font-serif text-3xl tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
              Experience
            </h2>
            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              2021 — PRESENT
            </span>
          </div>

          <div className="mt-8 space-y-12">
            {EXPERIENCE.map((item) => (
              <article
                key={item.team}
                className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-8"
              >
                <div className="sm:col-span-4">
                  <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {item.period}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {item.company}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {item.team}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-zinc-200/90 bg-zinc-100/70 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-8">
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {item.role}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.summary}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {item.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Open Source & Projects */}
        <section id="projects" className="scroll-mt-24 py-12">
          <div className="flex items-baseline justify-between border-b border-zinc-200/80 pb-4 dark:border-zinc-800/80">
            <h2 className="font-serif text-3xl tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
              Open Source &amp; Systems Work
            </h2>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              All repositories
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 space-y-6">
            {PROJECTS.map((project, idx) => (
              <article
                key={project.name}
                className="rounded-2xl border border-zinc-200/90 bg-white/80 p-6 transition-colors hover:border-zinc-300 sm:p-7 dark:border-zinc-800/90 dark:bg-zinc-950/60 dark:hover:border-zinc-700"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <Terminal className="h-4 w-4 text-zinc-400" />
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1.5 font-mono text-lg font-medium tracking-tight text-zinc-950 hover:underline dark:text-zinc-50"
                      >
                        {project.name}
                        <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                    <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                      {project.role}
                    </p>
                  </div>

                  <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                    {project.featuredMetric}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {project.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {project.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {idx === 0 && <SandboxWidget />}

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-100 pt-4 dark:border-zinc-800/70">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Focus Areas & Education */}
        <section id="focus" className="scroll-mt-24 py-12">
          <div className="border-b border-zinc-200/80 pb-4 dark:border-zinc-800/80">
            <h2 className="font-serif text-3xl tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
              Technical Focus
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {FOCUS_AREAS.map((area) => (
              <div
                key={area.title}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white/60 p-5 dark:border-zinc-800/80 dark:bg-zinc-950/40"
              >
                <div>
                  <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {area.description}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {area.items.map((item) => (
                    <span
                      key={item}
                      className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-200/80 bg-white/60 px-6 py-5 dark:border-zinc-800/80 dark:bg-zinc-950/40">
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                  {PROFILE.education.school}
                </p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  {PROFILE.education.degree}
                </p>
              </div>
            </div>
            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              EDUCATION
            </span>
          </div>
        </section>

        {/* Contact Footer */}
        <footer
          id="contact"
          className="scroll-mt-24 mt-8 border-t border-zinc-200/90 pt-12 dark:border-zinc-800/90"
        >
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-serif text-3xl tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
                Get in touch
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Always glad to talk about AI serving, LLM inference routing, Linux sandboxing, or distributed infrastructure.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-50 transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300"
              >
                <Mail className="h-4 w-4" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-600 dark:text-zinc-400">
            <p>© {new Date().getFullYear()} {PROFILE.name}</p>
            <p className="font-mono text-[11px]">{PROFILE.kicker}</p>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
