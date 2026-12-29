export interface AboutConfig {
  homeStatement: string;
  description: string;
  now: string;
  before: readonly string[];
  colophon?: string;
}

export const ABOUT: AboutConfig = {
  homeStatement:
    'Your app has logic flaws automated scanners cannot see. Syntropy Security is one PNPT-certified operator (currently pursuing HTB CPTS) from scoping to retest—backed by 10 assigned CVEs, 35+ published Hack The Box and HackSmarter writeups, and a public GitBook Field Manual. No sales layer, no junior handoff.',
  description:
    'About Syntropy Security: independent offensive security practice of Sankalp Devidas Hanwate (PNPT, HTB CPTS candidate), 10 CVEs, and 35+ published offensive writeups.',
  now:
    'Running fixed-scope Web, API, and Active Directory penetration tests worldwide while pursuing the Hack The Box Certified Penetration Testing Specialist (CPTS). Every engagement delivers reproducible proofs of concept, one free retest within 30 days, and developer-ready remediation.',
  before: [
    'PNPT-certified offensive security researcher specializing in manual exploitation—broken access control, chained business-logic flaws, Active Directory and AD CS abuse, multi-hop pivoting, and AI-augmented code review.',
    'Discovered 14 critical and high vulnerabilities across healthcare and financial web applications, earning 10 MITRE CVE assignments (SQLi to RCE, race conditions, integer overflows, IDOR, CSRF, RBAC bypass, and stored XSS) published via Packet Storm Security (#213711, #213712) and GitHub with reproducible PoCs and Nuclei templates.',
    'Published 35+ deep-dive offensive walkthroughs across HackSmarter (20) and Hack The Box (15), cleared 5 HTB Fortresses (AWS, Jet, Akerva, Context, Faraday) and 40+ machines, maintain the public Syntropy Field Manual on GitBook, and completed LetsDefend DFIR, Malware Analysis, and SOC Analyst paths (50+ badges) plus Blue Cape Practical Windows Forensics.'
  ],
  colophon:
    'Built with Astro on Cloudflare Workers using a static twelve-column grid. Self-hosted under one domain.'
};
