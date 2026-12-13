import { PROFILE, SOCIAL_LINKS } from '../data/profile';

export function Footer() {
  return (
    <footer className="mt-24 w-full sm:mt-36">
      <div
        className="mx-auto flex max-w-[960px] flex-col justify-between gap-3 border-t px-[clamp(1.25rem,4vw,3rem)] py-7 text-[12px] sm:flex-row sm:items-center"
        style={{
          borderColor: 'var(--rule)',
          color: 'var(--ink-faint)',
        }}
      >
        <span>{PROFILE.name}</span>

        <div className="flex flex-wrap items-center gap-6">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external
                ? { target: '_blank', rel: 'noreferrer' }
                : {})}
              className="footer-link"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
