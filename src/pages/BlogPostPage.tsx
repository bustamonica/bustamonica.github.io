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
      <div className="mx-auto max-w-[680px] px-6 pb-24 sm:px-8">
        <h1 className="font-display text-[34px] font-normal text-black">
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
    <article className="mx-auto max-w-[680px] px-6 pb-24 sm:px-8">
      <div className="text-[15px] text-neutral-600">
        <span>{PROFILE.name}</span>
        {post.displayDate && (
          <>
            <span className="mx-2">·</span>
            <span>{post.displayDate}</span>
          </>
        )}
      </div>

      <h1 className="font-display mt-2 text-[38px] leading-[1.18] font-normal text-black sm:text-[42px]">
        {post.title}
      </h1>

      <div className="prose-essay mt-8 text-[19px] leading-[1.7] text-black">
        {renderMarkdown(post.content)}
      </div>

      <div className="mt-14 border-t border-neutral-200 pt-6 text-[17px]">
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
