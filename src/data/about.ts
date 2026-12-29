export interface AboutConfig {
  homeStatement: string;
  description: string;
  now: string;
  before: readonly string[];
  colophon?: string;
}

export const ABOUT: AboutConfig = {
  homeStatement:
    'Independent offensive security researcher and penetration tester (PNPT, pursuing HTB CPTS). I run manual Web, API, and Active Directory engagements from scoping to retest—backed by 10 MITRE CVEs, 35+ published HTB and HackSmarter writeups, and reproducible proof-of-concept reporting.',
  description:
    'Syntropy Security — independent penetration testing and vulnerability research practice of Sankalp Devidas Hanwate (PNPT, HTB CPTS candidate).',
  now:
    'Available for direct fixed-scope Web, API, and Active Directory penetration tests as well as external affiliate / subcontracting engagements. Every assessment is executed manually with reproducible PoCs, developer-ready patches, and one complimentary 30-day retest.',
  before: [
    'PNPT-certified offensive security operator actively pursuing HTB CPTS. Focused on broken access control (IDOR/BOLA/BFLA), business-logic chaining, Active Directory and AD CS exploitation (ESC1, Kerberos, ACL abuse), and source-assisted code review.',
    'Discovered 14 critical and high vulnerabilities across healthcare and banking applications, earning 10 MITRE CVE assignments (SQLi to RCE, race conditions, integer overflows, IDOR, CSRF, RBAC bypass, and stored XSS) published via Packet Storm Security (#213711, #213712) and GitHub.',
    'Published 35+ full-length offensive walkthroughs across HackSmarter (20) and Hack The Box (15), cleared 5 HTB Fortresses (AWS, Jet, Akerva, Context, Faraday) and 40+ machines, maintain the public Syntropy Field Manual on GitBook, and completed LetsDefend DFIR, Malware Analysis, and SOC Analyst paths (50+ badges) plus Blue Cape Practical Windows Forensics.'
  ],
  colophon:
    'Built with Astro on Cloudflare Workers. Hardened with strict CSP, HSTS, and a live JSON API (/api/cves).'
};
