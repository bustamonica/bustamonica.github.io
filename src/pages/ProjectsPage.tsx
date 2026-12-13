import { OPEN_SOURCE } from '../data/profile';

export function ProjectsPage() {
  return (
    <div className="mx-auto max-w-[680px] px-6 pb-24 sm:px-8">
      <h1 className="font-display text-[36px] leading-tight font-normal text-black">
        Open Source &amp; Projects
      </h1>
      <p className="mt-2 text-[18px] text-neutral-600">
        Systems work on AI inference routing, Linux micro-sandboxes, and OS
        internals.
      </p>

      <div className="mt-10 space-y-11">
        {OPEN_SOURCE.map((project) => (
          <article key={project.name}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-[26px] leading-snug font-normal text-black">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="table-link"
                >
                  {project.name}
                </a>{' '}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="aux-link font-serif text-[16px]"
                >
                  (github)
                </a>
              </h2>
              <span className="text-[14px] text-neutral-600">{project.date}</span>
            </div>

            <p className="mt-2 text-[18.5px] leading-[1.65] text-black">
              {project.summary}
            </p>

            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[17.5px] leading-[1.6] text-neutral-800">
              {project.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
