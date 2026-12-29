export interface AboutConfig {
  homeStatement: string;
  description: string;
  now: string;
  before: readonly string[];
  colophon?: string;
}

export const ABOUT: AboutConfig = {
  homeStatement:
    'Your app has logic flaws automated scanners cannot see. Syntropy Security is one PNPT-certified operator from scoping to retest—manual and AI-augmented web, API, and Active Directory penetration testing backed by 10 assigned CVEs. No sales layer, no junior handoff.',
  description:
    'About Syntropy Security: independent offensive security practice of Sankalp Devidas Hanwate (PNPT), CVE research, and direct engagement terms.',
  now:
    'Running fixed-scope Web, API, and Active Directory penetration tests for SaaS engineering teams and enterprises worldwide. Every engagement delivers reproducible proofs of concept, one free retest within 60 days, and a signed Letter of Attestation for SOC 2 and ISO 27001 audits.',
  before: [
    'PNPT-certified offensive security researcher specializing in architectural failure analysis—authorization bypasses, chained business-logic exploitation, Active Directory and AD CS abuse, cloud and internal assessments, and AI-augmented code review.',
    'Discovered 14 critical and high vulnerabilities across healthcare and financial web applications, earning 10 MITRE CVE assignments (SQLi to RCE, race conditions, integer overflows, IDOR, CSRF, RBAC bypass, and stored XSS) published via Packet Storm Security (#213711, #213712) and GitHub with reproducible PoCs and Nuclei templates.'
  ],
  colophon:
    'Built with Astro on Cloudflare Workers using a static twelve-column grid. Self-hosted under one domain.'
};
