export interface Channel {
  id: string;
  name: string;
  description: string;
  workspaceId: string;
}

export interface Workspace {
  id: string;
  name: string;
  image?: string | null;
  ownerId: string;
  channels: Channel[];
  memberships: { id: string; userId: string }[];
  invitations: { id: string }[];
}

export const MOCK_USER = {
  id: 'anis',
  fullName: 'Anis',
  username: 'anis',
  imageUrl: '',
};

export const COMPANY = 'The Boring Company';
export const VM_NAME = 'boring-vm';
export const USER_EMAIL = 'anis@boringcompany.com';

export const DM_CHANNEL: Channel = {
  id: 'dm-leverage',
  name: 'Leverage',
  description: 'workspace agent',
  workspaceId: 'boring-company',
};

const mk = (names: string[]): Channel[] =>
  names.map((name) => ({
    id: name,
    name,
    description: 'built from your imported sessions',
    workspaceId: 'boring-company',
  }));

export const CHANNELS_BY_PROJECT = mk([
  'tunnel-api',
  'investor-materials',
  'website',
  'experiments',
]);

export const CHANNELS_BY_ACTIVITY = mk([
  'building',
  'fundraising',
  'writing',
  'experiments',
]);

export const MERIDIAN_CHANNEL: Channel = {
  id: 'client-meridian',
  name: 'client-meridian',
  description: 'created from your CLI — Meridian Group proposal',
  workspaceId: 'boring-company',
};

export const makeWorkspace = (channels: Channel[]): Workspace => ({
  id: 'boring-company',
  name: COMPANY,
  image: null,
  ownerId: MOCK_USER.id,
  channels,
  memberships: [{ id: 'm1', userId: MOCK_USER.id }],
  invitations: [],
});

export const IMPORT_LOG = [
  { t: 'Machine linked', d: 'anis@macbook-pro · Claude credentials found on disk — no sign-in needed' },
  { t: 'Reading your sessions', d: '~/.claude/projects — 142 sessions, Feb 12 → Jul 21' },
  { t: 'Reading your skills', d: '9 skills · deploy-preview, changelog-draft, invoice-parse…' },
  { t: 'Reading automations & memory', d: '3 cron jobs · CLAUDE.md · memory files' },
  { t: 'Understanding your work', d: '142 sessions cluster into 4 areas' },
  { t: 'Building your channels', d: 'tunnel-api · investor-materials · website · experiments' },
  { t: 'Flagging unfinished work', d: "2 sessions were abandoned mid-task — I'll ask you about them" },
  { t: 'Drawing the privacy line', d: '14 sessions look personal — kept private to you by default' },
  { t: 'Reading public context', d: 'boringcompany.com → company/profile.md written to the filesystem' },
  { t: 'Opening your workspace', d: "everything below now lives on boring-vm, your company's computer" },
];

export interface TreeItem {
  name: string;
  kind: 'dir' | 'file';
  locked?: boolean;
  active?: boolean;
}

export const FULL_TREE: TreeItem[] = [
  { name: 'sessions/tunnel-api (61)', kind: 'dir' },
  { name: 'sessions/investor-materials (34)', kind: 'dir' },
  { name: 'sessions/website (28)', kind: 'dir' },
  { name: 'sessions/experiments (19)', kind: 'dir' },
  { name: 'skills (9)', kind: 'dir' },
  { name: 'automations (3)', kind: 'dir' },
  { name: 'memory/CLAUDE.md', kind: 'file' },
  { name: 'flags/unfinished.md', kind: 'file' },
  { name: 'company/profile.md', kind: 'file' },
  { name: 'private (14)', kind: 'dir', locked: true },
];

export interface Proc {
  name: string;
  meta: string;
  done: boolean;
}

export const SEEDED_CHANNEL_INTRO: Record<string, { text: string; files: string[] }> = {
  'tunnel-api': {
    text: 'This channel was built from 61 of your sessions on the telemetry & controls API. The branch, your notes, and the abandoned rate-limit work all live here. Your deploy-preview skill is attached to this channel.',
    files: ['sessions/tunnel-api/', 'src/middleware/ratelimit.ts', 'notes/api-decisions.md'],
  },
  'investor-materials': {
    text: 'Built from 34 sessions — investor memo drafts, the tracking sheet, and your past bids. The weekly digest automation you built posts here now.',
    files: ['investor-memo-v4.md', 'vc-tracking.csv', 'pricing/2025-bids.md'],
  },
  website: {
    text: 'Built from 28 sessions on the site — copy iterations, the pricing-page experiment, and the analytics snippets.',
    files: ['site/copy-v7.md', 'pricing-experiment/', 'analytics.ts'],
  },
  experiments: {
    text: '19 sessions of things you tried once. Nothing here is team-visible yet — promote what you want to keep.',
    files: ['voice-notes-hack/', 'pdf-parser-test/', 'agents-eval/'],
  },
  building: {
    text: 'Your building work — 89 sessions across the API and the site now live here as files and traces.',
    files: ['sessions/building/', 'src/', 'notes/'],
  },
  fundraising: {
    text: 'Your fundraising work — memo drafts, tracking, past bids. The weekly digest automation posts here now.',
    files: ['investor-memo-v4.md', 'vc-tracking.csv'],
  },
  writing: {
    text: 'Copy, positioning drafts, and blog experiments — 28 sessions, now files.',
    files: ['site/copy-v7.md', 'positioning/'],
  },
};

/* ── the CLI sequence: gmail → inbox → reply → work ── */
export type CliLine = { type: 'cmd' | 'out' | 'gap'; text: string };

export const CLI_SCRIPT: CliLine[] = [
  { type: 'cmd', text: 'leverage connect gmail' },
  { type: 'out', text: '✓ gmail connected — anis@boringcompany.com · inbox synced to boring-vm' },
  { type: 'gap', text: '' },
  { type: 'cmd', text: 'leverage inbox' },
  { type: 'out', text: '3 unread' },
  { type: 'out', text: ' [1] Sarah Osei · Meridian Group — "Proposal request: downtown freight tunnel" · 2m' },
  { type: 'out', text: ' [2] Stripe — invoice #4127 paid · 1h' },
  { type: 'out', text: ' [3] Notion — weekly digest · 3h' },
  { type: 'gap', text: '' },
  { type: 'cmd', text: 'leverage read 1' },
  { type: 'out', text: 'from: sarah.osei@meridiangroup.com' },
  { type: 'out', text: 'Hi Anis — we need a feasibility proposal for a 4 km freight tunnel.' },
  { type: 'out', text: 'Budget window $250–400k. Decision Aug 15 — can you send something by Friday?' },
  { type: 'gap', text: '' },
  { type: 'cmd', text: 'leverage reply 1 "Thanks Sarah — you\'ll have a proposal by Friday."' },
  { type: 'out', text: '✓ sent from anis@boringcompany.com' },
  { type: 'gap', text: '' },
  { type: 'cmd', text: 'leverage work "draft the Meridian proposal from her email + our past bids"' },
  { type: 'out', text: '● agent started on boring-vm' },
  { type: 'out', text: '  created #client-meridian' },
  { type: 'out', text: '  drafting clients/meridian/proposal-draft.md' },
  { type: 'out', text: '  sources: email thread · pricing/2025-bids.md · your past sessions' },
];

export const EMAIL = {
  fromName: 'Sarah Osei',
  fromOrg: 'Meridian Group',
  fromAddr: 'sarah.osei@meridiangroup.com',
  subject: 'Proposal request — downtown freight tunnel',
  age: '2m ago',
  body: [
    'Hi Anis,',
    'We need a feasibility proposal for a 4 km freight tunnel downtown.',
    'Budget is $250–400k. We decide by Aug 15.',
    'Can you send something by Friday?',
  ],
  suggestedReply: "Thanks Sarah — you'll have a proposal by Friday.",
};
