import { PROFILE } from '../data/profile';
import { getPublishedPosts } from '../lib/posts';

interface BlogPageProps {
  onNavigate: (path: string) => void;
}

export function BlogPage({ onNavigate }: BlogPageProps) {
  const posts = getPublishedPosts();

  return (
    <div className="mx-auto max-w-[720px] px-6 pb-24 sm:px-8">
      <h1 className="font-display text-[28px] leading-[1.35] font-normal tracking-[0.01em] text-[#3f3f6d]">
        Blog
      </h1>

      {posts.length === 0 ? (
        <div className="mt-7 max-w-[560px] space-y-[14px] text-black">
          <p>
            Notes and essays on AI inference, serving performance, and systems
            engineering — coming soon.
          </p>
          <p>
            In the meantime, you can find my open-source work on{' '}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="bio-link"
            >
              GitHub
            </a>
            .
          </p>
        </div>
      ) : (
        <div className="mt-10 space-y-14">
          {posts.map((post) => (
            <article key={post.slug}>
              {post.displayDate && (
                <time className="block text-[17px] tracking-[0.02em] text-black">
                  {post.displayDate}
                </time>
              )}

              <h2 className="font-display mt-1.5 text-[26px] leading-[1.38] font-normal tracking-[0.01em]">
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${post.slug}`);
                  }}
                  className="text-[#3f3f6d] no-underline"
                >
                  {post.title}
                </a>
              </h2>

              {post.summary && (
                <p className="mt-2 max-w-[560px] text-[18px] leading-[1.45] text-black">
                  {post.summary}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
