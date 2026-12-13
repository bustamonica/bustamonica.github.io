import { getPostBySlug, renderMarkdown } from '../lib/posts';

interface BlogPostPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function BlogPostPage({ slug, onNavigate }: BlogPostPageProps) {
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <section className="fade-in grid grid-cols-1 gap-8 pt-[clamp(2rem,6vh,5.5rem)] md:grid-cols-12 md:gap-10 lg:gap-12">
        <div className="md:col-span-3">
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="text-link text-[12.5px]"
          >
            ← blog
          </a>
        </div>
        <div className="md:col-span-9">
          <p style={{ color: 'var(--ink-soft)' }}>Post not found.</p>
        </div>
      </section>
    );
  }

  return (
    <article className="fade-in grid grid-cols-1 items-start gap-8 pt-[clamp(2rem,6vh,5.5rem)] md:grid-cols-12 md:gap-10 lg:gap-12">
      <div className="space-y-3 md:col-span-3">
        {post.displayDate && (
          <time
            className="block font-mono text-[11.5px]"
            style={{ color: 'var(--ink-faint)' }}
          >
            {post.displayDate}
          </time>
        )}
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/blog');
          }}
          className="text-link inline-block text-[12.5px]"
        >
          ← blog
        </a>
      </div>

      <div className="md:col-span-9">
        <h1
          className="text-[22px] leading-[1.35] font-medium tracking-[-0.02em] sm:text-[26px]"
          style={{ color: 'var(--ink)' }}
        >
          {post.title}
        </h1>

        <div className="prose-essay mt-7">{renderMarkdown(post.content)}</div>
      </div>
    </article>
  );
}
