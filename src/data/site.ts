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
  'Independent Web, API, and Active Directory penetration testing by Sankalp Hanwate (PNPT, HTB CPTS candidate). 10 assigned CVEs and 35+ published writeups.';

export const SITE: SiteConfig = {
  lang: 'en',
  name: 'Syntropy Security',
  fullName: 'Sankalp Devidas Hanwate',
  role: 'PNPT · CPTS Candidate · Web, API & AD',
  jobTitle: 'Independent Penetration Tester & Security Researcher (PNPT)',
  company: 'Syntropy Security',
  tagline,
  description: `Syntropy Security — ${tagline}`,
  email: 'sankalpsmailid@gmail.com',
  githubUsers: [],
  sampleCommits: false,
  socials: [
    { label: 'GitHub', value: 'Sanka1pp', url: 'https://github.com/Sanka1pp' },
    { label: 'GitBook', value: 'Syntropy Field Manual', url: 'https://syntropy-security.gitbook.io/syntropy-security-docs' },
    { label: 'HTB', value: '54nK4lP3x3 · 15 writeups', url: 'https://app.hackthebox.com/public/users/1630957' },
    { label: 'HackSmarter', value: '20 writeups', url: 'https://www.hacksmarter.org/learners/33b864b2-b818-4abf-9e26-fd5107736dae' },
    { label: 'LetsDefend', value: '50+ badges · 3 paths', url: 'https://app.letsdefend.io/user/54nK4lP3x3' }
  ],
  nav: [
    { label: 'about', href: '/about' },
    { label: 'docs', href: '/docs' },
    { label: 'trace', href: '/trace' }
  ]
};
