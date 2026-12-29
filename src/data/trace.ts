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
    systems: 'web & api · active directory · aws cloud · nuclei · python',
    context:
      'Independent offensive security research and manual penetration testing practice covering web applications, APIs, Active Directory domains, and cloud infrastructure. Discovered 14 critical/high vulnerabilities (10 MITRE CVE assignments, Packet Storm #213711 and #213712) alongside public PoCs and Nuclei templates.',
    roles: [
      { name: 'founder & independent penetration tester (pnpt)', start: '2025-12' },
      { name: 'security assessments & vulnerability research', start: '2024-04', end: '2025-12' }
    ]
  },
  {
    id: 'offensive-labs',
    name: 'pnpt & offensive tradecraft',
    place: 'tcm security · hack the box · hacksmarter',
    kind: 'study',
    systems: 'active directory · ad cs · kerberos · web · linux & windows privesc',
    context:
      'Earned the hands-on Practical Network Penetration Tester (PNPT) certification covering external/internal pentesting, Active Directory compromise, and executive reporting. Completed 5 Hack The Box Fortresses (AWS, Jet, Akerva, Context, Faraday), 40+ HTB machines including Insane/Hard chains, and 35 published writeups (20 HackSmarter, 15 HTB).',
    roles: [
      { name: 'htb fortresses, insane/hard labs & hacksmarter writeups', start: '2023-11' },
      { name: 'pnpt & tcm offensive security track (peh · external pentest · osint)', start: '2023-10', end: '2026-09' }
    ]
  },
  {
    id: 'defensive-forensics',
    name: 'defensive security & forensics',
    place: 'letsdefend · blue cape security · security blue team',
    kind: 'study',
    systems: 'windows forensics · dfir · malware analysis · siem · detection',
    context:
      'Built blue-team depth across Windows forensics, DFIR, malware analysis, and vulnerability management (LetsDefend DFIR, Malware Analysis, and SOC paths with 50+ badges; Blue Cape Practical Windows Forensics; Security Blue Team) so offensive engagements ship with practical detection and remediation guidance.',
    roles: [
      { name: 'practical windows forensics (blue cape security)', start: '2025-04', end: '2025-04' },
      { name: 'dfir, malware analysis & soc paths (letsdefend · 50+ badges)', start: '2024-10', end: '2024-12' },
      { name: 'security blue team (dfir · vulnerability management · osint)', start: '2023-09', end: '2023-10' }
    ]
  }
];
