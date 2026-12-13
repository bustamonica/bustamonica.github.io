import { OPEN_SOURCE, PROFILE, SOCIAL_LINKS } from '../data/profile';
import { getPublishedPosts } from '../lib/posts';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const posts = getPublishedPosts();

  return (
    <div className="fade-in">
      {/* About — exact nanjiangwill.com 12-column asymmetric layout */}
      <section
        aria-label="About"
        className="grid grid-cols-1 items-start gap-8 pt-[clamp(2rem,6vh,5.5rem)] md:grid-cols-12 md:gap-10 lg:gap-12"
      >
        <div className="md:col-span-3">
          <div className="flex items-baseline gap-2.5 md:flex-col md:gap-1">
            <h1
              className="text-[14px] leading-[21px] font-medium tracking-[-0.01em]"
              style={{ color: 'var(--ink)' }}
            >
              {PROFILE.name}
            </h1>
            <span
              className="text-[12.5px] font-normal"
              style={{ color: 'var(--ink-faint)' }}
            >
              {PROFILE.location}
            </span>
          </div>
        </div>

        <div
          className="space-y-5 leading-[1.82] md:col-span-9"
          style={{ color: 'var(--ink-soft)' }}
        >
          <p>
            Software engineer based in New York, working at Google on{' '}
            <a
              href="https://workspace.google.com/products/pics/"
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              Pics
            </a>
            .
          </p>

          <p>
            Currently interested in AI inference, especially LLM routing,
            serving performance, and sandboxed code execution. I contribute to{' '}
            <a
              href="https://github.com/bustamonica/llm-d-router"
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              llm-d-router
            </a>{' '}
            and build{' '}
            <a
              href="https://github.com/bustamonica/micro-sandbox-bench"
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              micro-sandbox-bench
            </a>
            .
          </p>

          <p
            className="text-[0.93em] leading-[1.8]"
            style={{ color: 'var(--ink-faint)' }}
          >
            Previously worked on{' '}
            <a
              href="https://docs.cloud.google.com/developer-connect/docs/overview"
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              Google Cloud Developer Connect
            </a>
            , a platform for connecting external source code repositories and
            developer tools to Google Cloud.
          </p>

          <p
            className="text-[0.93em] leading-[1.8]"
            style={{ color: 'var(--ink-faint)' }}
          >
            Outside of work, I love dancing, reading, and walking my dog.
          </p>

          {/* Inline lowercase social row */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-[13px]">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.external
                  ? { target: '_blank', rel: 'noreferrer' }
                  : {})}
                className="text-link"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Open Source — nanjiangwill.com quiet two-column ruled section */}
      <section
        aria-label="Open source"
        className="mt-20 grid grid-cols-1 items-start gap-6 border-t pt-11 sm:mt-24 md:grid-cols-12 md:gap-10 lg:gap-12"
        style={{ borderColor: 'var(--rule)' }}
      >
        <h2
          className="text-[12px] leading-[18px] font-normal md:col-span-3"
          style={{ color: 'var(--ink-faint)' }}
        >
          open source
        </h2>

        <div className="md:col-span-9">
          {OPEN_SOURCE.map((item) => (
            <div
              key={item.name}
              className="grid grid-cols-1 gap-1.5 border-b py-4 first:pt-0 sm:grid-cols-[72px_1fr] sm:gap-4"
              style={{ borderColor: 'var(--rule)' }}
            >
              <span
                className="font-mono text-[11.5px] leading-[24px]"
                style={{ color: 'var(--ink-faint)' }}
              >
                {item.date}
              </span>
              <div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link text-[15px] font-medium"
                >
                  {item.name}
                </a>
                <p
                  className="mt-1 text-[14px] leading-[1.7]"
                  style={{ color: 'var(--ink-soft)' }}
                >
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Writing — appears automatically once posts are published */}
      {posts.length > 0 && (
        <section
          aria-label="Writing"
          className="mt-20 grid grid-cols-1 items-start gap-6 border-t pt-11 sm:mt-24 md:grid-cols-12 md:gap-10 lg:gap-12"
          style={{ borderColor: 'var(--rule)' }}
        >
          <h2
            className="text-[12px] leading-[18px] font-normal md:col-span-3"
            style={{ color: 'var(--ink-faint)' }}
          >
            writing
          </h2>

          <div className="md:col-span-9">
            {posts.map((post) => (
              <div
                key={post.slug}
                className="grid grid-cols-1 gap-1 border-b py-3.5 first:pt-0 sm:grid-cols-[96px_1fr] sm:items-baseline sm:gap-4"
                style={{ borderColor: 'var(--rule)' }}
              >
                <time
                  className="font-mono text-[11.5px]"
                  style={{ color: 'var(--ink-faint)' }}
                >
                  {post.displayDate}
                </time>
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${post.slug}`);
                  }}
                  className="text-link text-[15px]"
                >
                  {post.title}
                </a>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
