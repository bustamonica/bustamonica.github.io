import { EXPERIENCE, OPEN_SOURCE, PROFILE } from '../data/profile';
import { getPublishedPosts } from '../lib/posts';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const posts = getPublishedPosts();

  return (
    <div className="mx-auto max-w-[720px] px-6 pb-24 sm:px-8">
      {/* Intro prose — exact jasonwei.net rhythm */}
      <section className="max-w-[560px] space-y-[14px] text-black">
        <p>I am a software engineer based in New York, working at Google.</p>

        <p>
          I am currently working on Pics, Google Workspace’s AI image editor,
          where I build the core serving and agent stack.
        </p>

        <p>
          Previously, I worked on{' '}
          <a
            href="https://cloud.google.com/developer-connect"
            target="_blank"
            rel="noreferrer"
            className="bio-link"
          >
            Google Cloud Developer Connect
          </a>
          , a platform for connecting external source code repositories and
          developer tools to Google Cloud.
        </p>

        <p>
          I am currently interested in AI inference — especially LLM routing,
          serving performance, and sandboxed code execution. Outside work, I
          contribute to{' '}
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

        <p className="pt-1">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="bio-link"
          >
            GitHub
          </a>
          {' / '}
          <a href={`mailto:${PROFILE.email}`} className="bio-link">
            Email
          </a>
          {' / '}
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

      {/* Open Source — jasonwei.net Papers table format */}
      <section className="mt-14">
        <h2 className="mb-1.5 font-serif text-[25.5px] leading-[1.2] font-normal text-black sm:text-[28.5px]">
          Open Source
        </h2>
        <table className="w-full border-collapse">
          <tbody>
            {OPEN_SOURCE.map((item, idx) => (
              <tr key={item.name} className="align-baseline">
                <td
                  className={`w-[68px] pr-[10px] pb-[4px] text-left text-[0.72em] whitespace-nowrap text-black ${
                    idx === 0 ? 'pt-[6px]' : ''
                  }`}
                >
                  {item.date}
                </td>
                <td
                  className={`pb-[4px] leading-[1.3] ${
                    idx === 0 ? 'pt-[6px]' : ''
                  }`}
                >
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
                      className="aux-link"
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

      {/* Experience — jasonwei.net Talks & Media table format */}
      <section className="mt-[52px]">
        <h2 className="mb-1.5 font-serif text-[25.5px] leading-[1.2] font-normal text-black sm:text-[28.5px]">
          Experience
        </h2>
        <table className="w-full border-collapse">
          <tbody>
            {EXPERIENCE.map((row, idx) => (
              <tr key={row.organization} className="align-baseline">
                <td
                  className={`w-[68px] pr-[10px] pb-[6px] text-left text-[0.72em] whitespace-nowrap text-black ${
                    idx === 0 ? 'pt-[6px]' : ''
                  }`}
                >
                  {row.period}
                </td>
                <td
                  className={`pb-[6px] leading-[1.3] text-black ${
                    idx === 0 ? 'pt-[6px]' : ''
                  }`}
                >
                  <span>{row.organization}</span>
                  {row.role ? <span>, {row.role}</span> : null}.
                  {row.summary ? (
                    <span className="mt-0.5 block text-[0.9em] leading-[1.35]">
                      {row.summary}
                    </span>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Writing — appears automatically once posts are published */}
      {posts.length > 0 && (
        <section className="mt-[52px]">
          <h2 className="mb-1.5 font-serif text-[25.5px] leading-[1.2] font-normal text-black sm:text-[28.5px]">
            Writing
          </h2>
          <table className="w-full border-collapse">
            <tbody>
              {posts.map((post, idx) => (
                <tr key={post.slug} className="align-baseline">
                  <td
                    className={`w-[68px] pr-[10px] pb-[4px] text-left text-[0.72em] whitespace-nowrap text-black ${
                      idx === 0 ? 'pt-[6px]' : ''
                    }`}
                  >
                    {post.displayDate}
                  </td>
                  <td
                    className={`pb-[4px] leading-[1.3] ${
                      idx === 0 ? 'pt-[6px]' : ''
                    }`}
                  >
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
