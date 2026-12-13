import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PROFILE } from './data/profile';
import { getPostBySlug } from './lib/posts';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { HomePage } from './pages/HomePage';

function normalizePath(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

export function App() {
  const [path, setPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  const navigate = useCallback((nextPath: string) => {
    const normalized = normalizePath(nextPath);
    if (normalized !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', normalized);
    }
    setPath(normalized);
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (path === '/') {
      document.title = PROFILE.name;
    } else if (path === '/blog') {
      document.title = `blog | ${PROFILE.name}`;
    } else if (path.startsWith('/blog/')) {
      const slug = path.slice('/blog/'.length);
      const post = getPostBySlug(slug);
      document.title = post
        ? `${post.title} | ${PROFILE.name}`
        : `blog | ${PROFILE.name}`;
    } else {
      document.title = PROFILE.name;
    }
  }, [path]);

  const renderPage = () => {
    if (path === '/blog') {
      return <BlogPage onNavigate={navigate} />;
    }
    if (path.startsWith('/blog/')) {
      const slug = path.slice('/blog/'.length);
      return <BlogPostPage slug={slug} onNavigate={navigate} />;
    }
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <Header currentPath={path} onNavigate={navigate} />
      <main className="mx-auto w-full max-w-[960px] flex-1 px-[clamp(1.25rem,4vw,3rem)]">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
