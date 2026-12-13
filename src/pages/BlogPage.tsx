import { PROFILE } from '../data/profile';
import { getPublishedPosts } from '../lib/posts';

interface BlogPageProps {
  onNavigate: (path: string) => void;
}

export function BlogPage({ onNavigate }: BlogPageProps) {
  const posts = getPublishedPosts();

  return (
    <div className="mx-auto max-w-[680px] px-6 pb-24 sm:px-8">
      <h1 className="font-display text-[36px] leading-tight font-normal text-black">
        Blog
      </h1>

      {posts.length === 0 ? (
        <div className="mt-8 space-y-4 text-[19px] leading-[1.68] text-black">
          <p>
            Notes and essays on AI inference, serving performance, and systems
            engineering — coming soon.
          </p>
          <p className="text-[17px] text-neutral-600">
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
        <div className="mt-10 divide-y divide-neutral-200">
          {posts.map((post) => (
            <article key={post.slug} className="py-8 first:pt-0">
              <div className="text-[15px] text-neutral-600">
                <span>{PROFILE.name}</span>
                {post.displayDate && (
                  <>
                    <span className="mx-2">·</span>
                    <span>{post.displayDate}</span>
                  </>
                )}
              </div>

              <h2 className="font-display mt-2 text-[32px] leading-[1.2] font-normal text-black">
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${post.slug}`);
                  }}
                  className="text-black no-underline transition-opacity hover:opacity-65"
                >
                  {post.title}
                </a>
              </h2>

              {post.summary && (
                <p className="mt-3 text-[18.5px] leading-[1.65] text-neutral-700">
                  {post.summary}
                </p>
              )}

              <p className="mt-3 text-[17px]">
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${post.slug}`);
                  }}
                  className="bio-link"
                >
                  Read More
                </a>
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
