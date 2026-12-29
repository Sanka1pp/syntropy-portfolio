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
    name: 'syntropy security',
    place: 'mumbai, in · remote worldwide',
    kind: 'work',
    systems: 'web & api · active directory · ad cs · nuclei · python',
    context:
      'Independent offensive security practice and vulnerability research lab covering web applications, APIs, and Active Directory domains. Discovered 14 critical/high vulnerabilities (10 MITRE CVE assignments, Packet Storm #213711 and #213712) with public PoCs and Nuclei templates.',
    roles: [
      { name: 'founder & pentester (pnpt)', start: '2025-12' },
      { name: '10 cve advisories & research', start: '2024-04', end: '2025-12' }
    ]
  },
  {
    id: 'certifications',
    name: 'certifications & cpts',
    place: 'htb academy · tcm security',
    kind: 'study',
    systems: 'active directory · web · pivoting · reporting',
    context:
      'Earned the hands-on Practical Network Penetration Tester (PNPT) certification covering external/internal pentesting, Active Directory compromise, and executive debriefing. Actively pursuing the Hack The Box Certified Penetration Testing Specialist (CPTS) alongside completed TCM Security offensive tracks (PEH, External Pentest Playbook, OSINT).',
    roles: [
      { name: 'htb cpts (in progress)', start: '2026-09' },
      { name: 'pnpt certified (tcm)', start: '2024-04', end: '2026-09' },
      { name: 'tcm offensive core (peh · osint)', start: '2023-10', end: '2024-04' }
    ]
  },
  {
    id: 'offensive-labs',
    name: 'htb & hacksmarter',
    place: '35+ writeups · gitbook',
    kind: 'work',
    systems: 'htb fortresses · insane/hard labs · gitbook manual',
    context:
      'Published 35+ deep-dive offensive walkthroughs (20 on HackSmarter, 15 on Hack The Box) plus the public Syntropy Field Manual on GitBook. Cleared 5 HTB Fortresses (AWS, Jet, Akerva, Context, Faraday) and 40+ machines including Insane/Hard AD and web chains (Enigma, DoubleTake, Takeoff, Unclaimed, Layover, Ghost, Skyfall).',
    roles: [
      { name: 'hacksmarter · 20 writeups', start: '2024-06' },
      { name: 'htb · 15 writeups, 5 fortresses', start: '2023-11' },
      { name: 'gitbook field manual (public)', start: '2024-01' }
    ]
  },
  {
    id: 'defensive-forensics',
    name: 'dfir & blue team',
    place: 'letsdefend · blue cape · sbt',
    kind: 'study',
    systems: 'windows forensics · dfir · malware analysis · siem',
    context:
      'Completed LetsDefend DFIR, Malware Analysis, and SOC Analyst paths (50+ badges), Blue Cape Practical Windows Forensics, and Security Blue Team modules (Digital Forensics, Vulnerability Management, OSINT) so every offensive report ships with practical detection and remediation guidance.',
    roles: [
      { name: 'windows forensics (blue cape)', start: '2025-04', end: '2025-04' },
      { name: 'letsdefend · 3 paths, 50+ badges', start: '2024-10', end: '2024-12' },
      { name: 'security blue team (dfir · osint)', start: '2023-09', end: '2023-10' }
    ]
  }
];
