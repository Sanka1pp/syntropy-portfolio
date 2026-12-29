/** A month written YYYY-MM, zero-padded so months sort and compare as strings. */
export type Month = `${number}-${0 | 1}${number}`;

export interface TraceRole {
  name: string;
  start: Month;
  end?: Month;
}

export interface TraceGroup {
  id: string;
  name: string;
  place: string;
  kind: 'work' | 'study';
  systems: string;
  context: string;
  roles: TraceRole[];
}

export const TRACE: TraceGroup[] = [
  {
    id: 'syntropy',
    name: 'Syntropy Security',
    place: 'Mumbai · Global',
    kind: 'work',
    systems: 'Web & API · Active Directory · AD CS · Nuclei · Python',
    context:
      'Independent offensive security practice and vulnerability research lab covering web applications, APIs, and Active Directory domains. Discovered 14 critical/high vulnerabilities (10 MITRE CVE assignments, Packet Storm #213711 and #213712) with public PoCs and Nuclei templates.',
    roles: [
      { name: 'Founder & Pentester (PNPT)', start: '2025-12' },
      { name: '10 CVE Advisories & Research', start: '2024-04', end: '2025-12' }
    ]
  },
  {
    id: 'certifications',
    name: 'Certifications',
    place: 'TCM · HTB Academy',
    kind: 'study',
    systems: 'Active Directory · Web · Pivoting · Reporting',
    context:
      'Earned the hands-on Practical Network Penetration Tester (PNPT) certification covering external/internal pentesting, Active Directory compromise, and executive debriefing. Actively pursuing the Hack The Box Certified Penetration Testing Specialist (CPTS) alongside completed TCM Security tracks (PEH, External Pentest Playbook, OSINT).',
    roles: [
      { name: 'HTB CPTS (In Progress)', start: '2026-09' },
      { name: 'PNPT Certified (TCM)', start: '2024-04', end: '2026-09' },
      { name: 'TCM Core (PEH · OSINT)', start: '2023-10', end: '2024-04' }
    ]
  },
  {
    id: 'offensive-labs',
    name: 'HTB & HackSmarter',
    place: '35+ Writeups',
    kind: 'work',
    systems: 'HTB Fortresses · Insane/Hard Labs · GitBook Manual',
    context:
      'Published 35+ deep-dive offensive walkthroughs (20 on HackSmarter, 15 on Hack The Box) plus the public Syntropy Field Manual on GitBook. Cleared 5 HTB Fortresses (AWS, Jet, Akerva, Context, Faraday) and 40+ machines including Insane/Hard AD and web chains (Enigma, DoubleTake, Takeoff, Unclaimed, Layover, Ghost, Skyfall).',
    roles: [
      { name: 'HackSmarter · 20 Writeups', start: '2024-06' },
      { name: 'HTB · 15 Writeups, 5 Fortresses', start: '2023-11' },
      { name: 'GitBook Field Manual', start: '2024-01' }
    ]
  },
  {
    id: 'defensive-forensics',
    name: 'DFIR & Blue Team',
    place: 'LetsDefend · SBT',
    kind: 'study',
    systems: 'Windows Forensics · DFIR · Malware Analysis · SIEM',
    context:
      'Completed LetsDefend DFIR, Malware Analysis, and SOC Analyst paths (50+ badges), Blue Cape Practical Windows Forensics, and Security Blue Team modules (Digital Forensics, Vulnerability Management, OSINT) so every offensive report ships with practical detection and remediation guidance.',
    roles: [
      { name: 'Windows Forensics (Blue Cape)', start: '2025-04', end: '2025-04' },
      { name: 'LetsDefend · 3 Paths, 50+ Badges', start: '2024-10', end: '2024-12' },
      { name: 'Security Blue Team (DFIR)', start: '2023-09', end: '2023-10' }
    ]
  }
];
