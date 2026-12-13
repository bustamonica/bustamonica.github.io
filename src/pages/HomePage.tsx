import { EXPERIENCE, OPEN_SOURCE, PROFILE } from '../data/profile';
import { getPublishedPosts } from '../lib/posts';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const posts = getPublishedPosts();

  return (
    <div className="mx-auto max-w-[680px] px-6 pb-24 sm:px-8">
      {/* Intro prose — jasonwei.net cadence */}
      <section className="space-y-4 text-[19px] leading-[1.68] text-black">
        <p>
          I am a software engineer based in New York, working at Google.
        </p>

        <p>
          I am currently working on <strong>Pics</strong>, Google Workspace’s AI
          image editor, where I build the core serving and agent stack.
        </p>

        <p>
          Previously, I worked on <strong>Google Cloud Developer Connect</strong>{' '}
          on multi-region git event infrastructure, multi-tenant VPC egress
          proxies, and shared OAuth services.
        </p>

        <p>
          I am currently interested in <strong>AI inference</strong> — especially
          LLM routing, serving performance, and sandboxed code execution. Outside
          work, I contribute to{' '}
          <a
            href="https://github.com/bustamonica/llm-d-router"
            target="_blank"
            rel="noreferrer"
            className="bio-link"
          >
            llm-d-router
          </a>{' '}
          and build{' '}
          <a
            href="https://github.com/bustamonica/micro-sandbox-bench"
            target="_blank"
            rel="noreferrer"
            className="bio-link"
          >
            micro-sandbox-bench
          </a>
          .
        </p>

        <p>
          I am starting to write notes and essays on my{' '}
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="bio-link"
          >
            blog
          </a>
          .
        </p>

        <p className="pt-2 text-[18px]">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="bio-link"
          >
            GitHub
          </a>
          <span className="mx-2 text-neutral-400">/</span>
          <a href={`mailto:${PROFILE.email}`} className="bio-link">
            Email
          </a>
          <span className="mx-2 text-neutral-400">/</span>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="bio-link"
          >
            Blog
          </a>
        </p>
      </section>

      {/* Open Source — jasonwei.net date-table style */}
      <section className="mt-14">
        <h2 className="font-display mb-3 text-[25px] font-normal tracking-[-0.01em] text-black">
          Open Source
        </h2>
        <table className="w-full border-collapse">
          <tbody>
            {OPEN_SOURCE.map((item) => (
              <tr key={item.name} className="align-baseline">
                <td className="w-[78px] py-1.5 pr-3 text-left text-[13.5px] whitespace-nowrap text-neutral-700">
                  {item.date}
                </td>
                <td className="py-1.5 text-[18.5px] leading-[1.55]">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="table-link"
                  >
                    {item.title}
                  </a>{' '}
                  {item.tag && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="aux-link text-[16.5px]"
                    >
                      ({item.tag})
                    </a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Experience — compact date-table */}
      <section className="mt-12">
        <h2 className="font-display mb-3 text-[25px] font-normal tracking-[-0.01em] text-black">
          Experience
        </h2>
        <table className="w-full border-collapse">
          <tbody>
            {EXPERIENCE.map((row) => (
              <tr key={row.organization} className="align-baseline">
                <td className="w-[78px] py-1.5 pr-3 text-left text-[13.5px] whitespace-nowrap text-neutral-700">
                  {row.period}
                </td>
                <td className="py-1.5 text-[18.5px] leading-[1.55] text-black">
                  <span className="font-medium">{row.organization}</span>
                  {row.role ? (
                    <span className="text-neutral-700">, {row.role}</span>
                  ) : null}
                  {row.summary ? (
                    <p className="mt-0.5 text-[16.5px] leading-[1.55] text-neutral-600">
                      {row.summary}
                    </p>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Recent Writing — automatically shown once posts are published */}
      {posts.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display mb-3 text-[25px] font-normal tracking-[-0.01em] text-black">
            Writing
          </h2>
          <table className="w-full border-collapse">
            <tbody>
              {posts.map((post) => (
                <tr key={post.slug} className="align-baseline">
                  <td className="w-[78px] py-1.5 pr-3 text-left text-[13.5px] whitespace-nowrap text-neutral-700">
                    {post.displayDate}
                  </td>
                  <td className="py-1.5 text-[18.5px] leading-[1.55]">
                    <a
                      href={`/blog/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/blog/${post.slug}`);
                      }}
                      className="table-link"
                    >
                      {post.title}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
