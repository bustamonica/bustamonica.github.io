import { PROFILE } from '../data/profile';
import { getPostBySlug, renderMarkdown } from '../lib/posts';

interface BlogPostPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function BlogPostPage({ slug, onNavigate }: BlogPostPageProps) {
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <div className="mx-auto max-w-[720px] px-6 pb-24 sm:px-8">
        <h1 className="font-display text-[28px] font-normal text-[#3f3f6d]">
          Post not found
        </h1>
        <p className="mt-4">
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="bio-link"
          >
            ← Back to Blog
          </a>
        </p>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-[660px] px-6 pb-24 sm:px-8">
      <div className="text-[16px] text-black">
        <span>{PROFILE.name}</span>
        {post.displayDate && (
          <>
            {' · '}
            <time>{post.displayDate}</time>
          </>
        )}
      </div>

      <h1 className="font-display mt-2 text-[32px] leading-[1.25] font-normal tracking-[0.01em] text-[#3f3f6d] sm:text-[38px]">
        {post.title}
      </h1>

      <div className="prose-essay mt-7 text-black">
        {renderMarkdown(post.content)}
      </div>

      <div className="mt-12 text-[17px]">
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/blog');
          }}
          className="bio-link"
        >
          ← Back to Blog
        </a>
      </div>
    </article>
  );
}
