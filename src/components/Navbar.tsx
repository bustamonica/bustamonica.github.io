import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Focus', href: '#focus' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-[#faf9f6]/85 backdrop-blur-md dark:border-zinc-800/80 dark:bg-[#111113]/85">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-zinc-900 transition-opacity hover:opacity-75 dark:text-zinc-100"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-zinc-900 font-serif text-xs tracking-tight text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900">
            ML
          </span>
          <span className="font-medium tracking-tight">Monica Liu</span>
        </a>

        <nav className="flex items-center gap-1 sm:gap-2" aria-label="Primary">
          <div className="flex items-center gap-0.5 sm:gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-md px-2 py-1.5 text-xs text-zinc-600 transition-colors hover:bg-zinc-200/60 hover:text-zinc-950 sm:px-3 sm:text-sm dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100 ${
                  link.label === 'Focus' ? 'hidden sm:inline-block' : ''
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200/90 text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-100"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>
      </div>
    </header>
  );
}
