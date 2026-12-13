import { OPEN_SOURCE } from '../data/profile';

export function ProjectsPage() {
  return (
    <div className="mx-auto max-w-[720px] px-6 pb-24 sm:px-8">
      <h1 className="font-display text-[28px] leading-[1.35] font-normal tracking-[0.01em] text-[#3f3f6d]">
        Projects
      </h1>

      <div className="mt-8 space-y-9">
        {OPEN_SOURCE.map((project) => (
          <article key={project.name}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-[21px] leading-[1.3] font-normal text-black">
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
                  className="aux-link text-[17px]"
                >
                  (github)
                </a>
              </h2>
              <span className="text-[0.75em] text-black">{project.date}</span>
            </div>

            <p className="mt-2 max-w-[600px] leading-[1.45] text-black">
              {project.summary}
            </p>

            <ul className="mt-2.5 max-w-[600px] list-disc space-y-1 pl-6 text-[17.5px] leading-[1.45] text-black">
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
