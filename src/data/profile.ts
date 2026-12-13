export interface OpenSourceItem {
  date: string;
  name: string;
  url: string;
  summary: string;
}

export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}

export const PROFILE = {
  name: 'Monica Liu',
  location: 'New York',
  email: 'lwylwy210@gmail.com',
  githubUrl: 'https://github.com/bustamonica',
  linkedinUrl: 'https://www.linkedin.com/in/monica-liu-1b89921ab/',
  xUrl: 'https://x.com/MonicaLiu671289',
};

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'x', href: PROFILE.xUrl, external: true },
  { label: 'linkedin', href: PROFILE.linkedinUrl, external: true },
  { label: 'github', href: PROFILE.githubUrl, external: true },
  { label: 'email', href: `mailto:${PROFILE.email}`, external: false },
];

export const OPEN_SOURCE: OpenSourceItem[] = [
  {
    date: '2026',
    name: 'llm-d-router',
    url: 'https://github.com/bustamonica/llm-d-router',
    summary:
      'Contributor to llm-d, an open-source LLM inference router. Built 72x faster lock-free Go routing snapshots and zero-overhead shadow scheduling evaluation.',
  },
];
