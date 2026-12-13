import { useEffect, useState } from 'react';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_ITEMS = [
  { label: 'index', path: '/' },
  { label: 'blog', path: '/blog' },
];

const LIGHT_ICON =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#fbfbf8"/><circle cx="16" cy="16" r="6" fill="#d9381e"/></svg>'
  );

const DARK_ICON =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#121211"/><circle cx="16" cy="16" r="6" fill="#ff5c3e"/></svg>'
  );

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');

    const meta = document.getElementById('theme-color');
    if (meta) meta.setAttribute('content', next ? '#121211' : '#fbfbf8');
    const icon = document.getElementById('dynamic-favicon');
    if (icon) icon.setAttribute('href', next ? DARK_ICON : LIGHT_ICON);
  };

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  return (
    <header className="w-full">
      <div className="mx-auto flex max-w-[960px] items-center justify-end px-[clamp(1.25rem,4vw,3rem)] py-6 sm:py-9">
        <nav
          aria-label="Primary"
          className="flex items-center gap-6 text-[13px] tracking-[-0.01em] sm:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.path);
                }}
                aria-current={active ? 'page' : undefined}
                className="transition-colors duration-150"
                style={{
                  color: active ? 'var(--ink)' : 'var(--ink-faint)',
                }}
                onMouseEnter={(e) => {
                  if (!active) e.currentTarget.style.color = 'var(--ink)';
                }}
                onMouseLeave={(e) => {
                  if (!active) e.currentTarget.style.color = 'var(--ink-faint)';
                }}
              >
                {item.label}
              </a>
            );
          })}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light or dark theme"
            title="Toggle light / dark"
            className="inline-flex h-5 w-5 cursor-pointer items-center justify-center transition-colors duration-150 focus:outline-none"
            style={{ color: 'var(--ink-faint)' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--ink)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--ink-faint)';
            }}
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
              <circle
                cx="8"
                cy="8"
                r="6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.35"
              />
              <path d="M8 2 A6 6 0 0 1 8 14 Z" fill="currentColor" />
            </svg>
          </button>
        </nav>
      </div>
    </header>
  );
}
