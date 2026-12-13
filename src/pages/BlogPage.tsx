import { PROFILE } from '../data/profile';
import { getPublishedPosts } from '../lib/posts';

interface BlogPageProps {
  onNavigate: (path: string) => void;
}

export function BlogPage({ onNavigate }: BlogPageProps) {
  const posts = getPublishedPosts();

  return (
    <section
      aria-label="Blog"
      className="fade-in grid grid-cols-1 items-start gap-8 pt-[clamp(2rem,6vh,5.5rem)] md:grid-cols-12 md:gap-10 lg:gap-12"
    >
      <div className="md:col-span-3">
        <h1
          className="text-[12px] leading-[18px] font-normal"
          style={{ color: 'var(--ink-faint)' }}
        >
          blog
        </h1>
      </div>

      <div className="md:col-span-9">
        {posts.length === 0 ? (
          <div className="space-y-4 leading-[1.82]" style={{ color: 'var(--ink-soft)' }}>
            <p>
              Notes and essays on AI inference, serving performance, and systems
              engineering — coming soon.
            </p>
            <p className="text-[0.93em]" style={{ color: 'var(--ink-faint)' }}>
              In the meantime, see{' '}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                github
              </a>
              .
            </p>
          </div>
        ) : (
          <div>
            {posts.map((post) => (
              <article
                key={post.slug}
                className="grid grid-cols-1 gap-1.5 border-b py-5 first:pt-0 sm:grid-cols-[96px_1fr] sm:items-baseline sm:gap-4"
                style={{ borderColor: 'var(--rule)' }}
              >
                <time
                  className="font-mono text-[11.5px]"
                  style={{ color: 'var(--ink-faint)' }}
                >
                  {post.displayDate}
                </time>
                <div>
                  <h2 className="text-[15.5px] font-medium">
                    <a
                      href={`/blog/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/blog/${post.slug}`);
                      }}
                      className="text-link"
                    >
                      {post.title}
                    </a>
                  </h2>
                  {post.summary && (
                    <p
                      className="mt-1.5 text-[14px] leading-[1.7]"
                      style={{ color: 'var(--ink-soft)' }}
                    >
                      {post.summary}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
