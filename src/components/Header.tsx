import { PROFILE } from '../data/profile';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Blog', path: '/blog' },
];

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  return (
    <header className="mx-auto flex w-full max-w-[1040px] items-baseline justify-between px-6 pt-9 pb-10 sm:px-10 sm:pt-11 sm:pb-14">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/');
        }}
        className="font-display text-[30px] leading-none font-normal tracking-[-0.01em] text-black no-underline sm:text-[34px]"
      >
        {PROFILE.name}
      </a>

      <nav className="flex items-center gap-6 sm:gap-8" aria-label="Primary">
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
              className={`pb-0.5 text-[18px] leading-none text-black no-underline transition-opacity hover:opacity-65 ${
                active ? 'border-b border-black' : 'border-b border-transparent'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
