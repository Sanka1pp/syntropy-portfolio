export interface SocialLink {
  label: string;
  value: string;
  url: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  lang: string;
  name: string;
  fullName: string;
  role: string;
  jobTitle?: string;
  company?: string;
  tagline: string;
  description: string;
  email?: string;
  githubUsers: readonly string[];
  sampleCommits?: boolean;
  socials: readonly SocialLink[];
  nav: readonly NavItem[];
}

const tagline =
  'Manual web, API, and Active Directory penetration testing. PNPT-certified, pursuing HTB CPTS, 10 assigned CVEs, and 35+ published HTB & HackSmarter writeups.';

export const SITE: SiteConfig = {
  lang: 'en',
  name: 'syntropy security',
  fullName: 'Sankalp Devidas Hanwate',
  role: 'pnpt · cpts candidate · web, api & active directory',
  jobTitle: 'Independent Penetration Tester & Security Researcher (PNPT · CPTS Candidate)',
  company: 'Syntropy Security',
  tagline,
  description: `Syntropy Security — independent offensive security practice of Sankalp Devidas Hanwate (PNPT, CPTS candidate). ${tagline}`,
  email: 'sankalpsmailid@gmail.com',
  githubUsers: [],
  sampleCommits: false,
  socials: [
    { label: 'github', value: 'Sanka1pp', url: 'https://github.com/Sanka1pp' },
    { label: 'gitbook', value: 'syntropy-security-docs', url: 'https://syntropy-security.gitbook.io/syntropy-security-docs' },
    { label: 'htb', value: '54nK4lP3x3 · 15 writeups', url: 'https://app.hackthebox.com/public/users/1630957' },
    { label: 'hacksmarter', value: '20 writeups', url: 'https://www.hacksmarter.org/learners/33b864b2-b818-4abf-9e26-fd5107736dae' },
    { label: 'letsdefend', value: '50+ badges · 3 paths', url: 'https://app.letsdefend.io/user/54nK4lP3x3' }
  ],
  nav: [
    { label: 'about', href: '/about' },
    { label: 'docs', href: '/docs' },
    { label: 'trace', href: '/trace' }
  ]
};
