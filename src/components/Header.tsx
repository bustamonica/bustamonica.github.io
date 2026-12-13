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
    <header className="mx-auto flex w-full max-w-[1400px] items-baseline justify-between px-6 pt-7 pb-11 sm:px-14 sm:pt-9 sm:pb-16">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/');
        }}
        className="font-display text-[24px] leading-[1.4] font-normal tracking-[0.01em] text-black no-underline sm:text-[31px]"
      >
        {PROFILE.name}
      </a>

      <nav className="flex items-center gap-[18px]" aria-label="Primary">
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
              className={`py-[2px] text-[17px] leading-[1.2] text-black no-underline sm:text-[19px] ${
                active ? 'border-b border-black' : ''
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
