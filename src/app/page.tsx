'use client';

/*
  First-run flow, one route.

  Phases:
    signup   → sign-up modal (mock; any click continues)
    usecase  → personal vs team
    goals    → what do you want to accomplish
    exp      → AI familiarity
    tools    → which tools to connect (multi-select)
    connect  → npx leverage connect + linking sequence  (existing)
    prelude  → the three-beat welcome (existing)

  Only signup has no progress dots and shows the close button. Every step
  after that shows 5 progress dots (usecase, goals, exp, tools, connect).
*/

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';

import LeverageLogo from '@/components/icons/LeverageLogo';
import Desktop from '@/components/icons/Desktop';
import OnboardingShell from '@/components/onboarding/OnboardingShell';
import Poster from '@/components/onboarding/Poster';
import QuestionPanel from '@/components/onboarding/QuestionPanel';
import SignupPanel from '@/components/onboarding/SignupPanel';
import OptionCard from '@/components/onboarding/OptionCard';
import OptionPill from '@/components/onboarding/OptionPill';
import {
  PersonalIcon,
  TeamIcon,
  AutomateIcon,
  DraftIcon,
  ResearchIcon,
  BackgroundAgentIcon,
  ExploreIcon,
  MigrateIcon,
  Level1Icon,
  Level2Icon,
  Level3Icon,
  Level4Icon,
  MailIcon,
  KanbanIcon,
  DocIcon,
  TerminalIcon,
  SlackIcon,
  InboxIcon,
  CalendarIcon,
  CogIcon,
  RobotIcon,
  MicIcon,
  SparklesIcon,
  FolderIcon,
  CodeIcon,
} from '@/components/onboarding/StepIcons';
import {
  CursorLogo,
  GmailLogo,
  LinearLogo,
  NotionLogo,
  ToolRow,
} from '@/components/leverage/BrandIcons';

type Phase =
  | 'signup'
  | 'usecase'
  | 'goals'
  | 'exp'
  | 'tools'
  | 'connect'
  | 'prelude';

const QUESTION_PHASES: Phase[] = ['usecase', 'goals', 'exp', 'tools', 'connect'];
const stepFor = (p: Phase) => Math.max(1, QUESTION_PHASES.indexOf(p) + 1);

/* ─────────────────────  Connect / prelude constants (preserved) ───────────────────── */

const LINK_STEPS = [
  { label: 'anis@macbook-pro linked', icon: 'machine' as const },
  { label: 'Gmail connected', icon: 'gmail' as const },
  { label: 'Linear connected', icon: 'linear' as const },
  { label: 'Notion connected', icon: 'notion' as const },
  { label: 'Cursor connected', icon: 'cursor' as const },
  {
    label: '142 sessions · 9 skills · 3 automations → boring-vm',
    icon: 'summary' as const,
  },
];

const BEATS = [
  {
    big: 'The Boring Company has its own computer now.',
    small: 'boring-vm · always on',
  },
  { big: 'Your agents live there. Your tools are connected.', small: 'tools' },
  { big: 'Welcome in.', small: '' },
];

const StepIcon = ({ icon }: { icon: (typeof LINK_STEPS)[number]['icon'] }) => {
  if (icon === 'gmail') return <GmailLogo size={17} />;
  if (icon === 'linear') return <LinearLogo size={17} />;
  if (icon === 'notion') return <NotionLogo size={17} />;
  if (icon === 'cursor') return <CursorLogo size={17} />;
  if (icon === 'machine')
    return (
      <span className="inline-flex items-center justify-center w-[17px] h-[17px] rounded-[5px] bg-[#161718] border border-[#33363b] text-white/85">
        <Desktop color="currentColor" size={11} />
      </span>
    );
  return (
    <span className="inline-flex items-center justify-center w-[17px] h-[17px] rounded-[5px] bg-[#161718] border border-[#33363b] text-[#e4f222]">
      <LeverageLogo size={9} />
    </span>
  );
};

/* ─────────────────────  Page  ───────────────────── */

export default function Onboarding() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>('signup');

  /* selections */
  const [usecase, setUsecase] = useState<string | null>(null);
  const [goal, setGoal] = useState<string | null>(null);
  const [expLevel, setExpLevel] = useState<string | null>(null);
  const [tools, setTools] = useState<string[]>(['gmail', 'linear', 'notion', 'cursor']);

  /* connect + prelude local state */
  const [connectSubPhase, setConnectSubPhase] = useState<'idle' | 'linking' | 'ready'>('idle');
  const [linkStep, setLinkStep] = useState(-1);
  const [beat, setBeat] = useState(0);
  const [copied, setCopied] = useState(false);

  /* signup tab display state (purely cosmetic in mock) */
  const [signupTab, setSignupTab] = useState('boring-vm');

  const goBack = () => {
    const flow: Phase[] = ['signup', 'usecase', 'goals', 'exp', 'tools', 'connect', 'prelude'];
    const i = flow.indexOf(phase);
    if (i > 0) setPhase(flow[i - 1]);
  };

  /* connect state machine — mirrors the original flow */
  useEffect(() => {
    if (phase !== 'connect') return;
    if (connectSubPhase !== 'linking') return;
    if (linkStep >= LINK_STEPS.length - 1) {
      const t = setTimeout(() => setConnectSubPhase('ready'), 500);
      return () => clearTimeout(t);
    }
    const delay =
      linkStep === -1
        ? 620
        : linkStep === LINK_STEPS.length - 2
        ? 520
        : 340;
    const t = setTimeout(() => setLinkStep((s) => s + 1), delay);
    return () => clearTimeout(t);
  }, [phase, connectSubPhase, linkStep]);

  /* prelude */
  useEffect(() => {
    if (phase !== 'prelude') return;
    if (beat >= BEATS.length) {
      router.push('/client');
      return;
    }
    const t = setTimeout(
      () => setBeat((b) => b + 1),
      beat === BEATS.length - 1 ? 1700 : 2300,
    );
    return () => clearTimeout(t);
  }, [phase, beat, router]);

  /* signup tab → poster copy mapping (mock product-tab feel) */
  const posterCopy = useMemo(
    () => ({
      'boring-vm': {
        productTag: 'ALWAYS ON',
        title: 'BORING-VM',
        subtitle: 'The always-on computer where your work lives. Your agents run here.',
      },
      drafter: {
        productTag: 'AGENT',
        title: 'DRAFTER',
        subtitle: 'Writes proposals, replies, and briefs in your voice.',
      },
      triage: {
        productTag: 'AGENT',
        title: 'TRIAGE',
        subtitle: 'Watches your inbox. Answers the small stuff. Escalates the rest.',
      },
      archive: {
        productTag: 'PLACE',
        title: 'ARCHIVE',
        subtitle: 'Every file, every thread. Searchable and shared, not siloed.',
      },
    })[signupTab] ?? {
      productTag: 'ALWAYS ON',
      title: 'BORING-VM',
      subtitle: '',
    },
    [signupTab],
  );

  /* ─────────────────────  Render  ───────────────────── */

  const posterVariant =
    phase === 'signup'
      ? 'signup'
      : phase === 'usecase'
      ? 'usecase'
      : phase === 'goals'
      ? 'goals'
      : phase === 'exp'
      ? 'experience'
      : phase === 'tools'
      ? 'tools'
      : phase === 'connect'
      ? 'signup'
      : 'welcome';

  const poster = (
    <Poster
      variant={posterVariant}
      {...(phase === 'signup'
        ? {
            productTag: posterCopy.productTag,
            title: posterCopy.title,
            subtitle: posterCopy.subtitle,
            tabs: ['boring-vm', 'drafter', 'triage', 'archive'],
            activeTab: signupTab,
            onTabClick: setSignupTab,
          }
        : {})}
    />
  );

  return (
    <>
      {phase === 'signup' && (
        <OnboardingShell
          poster={poster}
          onClose={() => setPhase('usecase')}
        >
          <SignupPanel onContinue={() => setPhase('usecase')} />
        </OnboardingShell>
      )}

      {phase === 'usecase' && (
        <OnboardingShell
          poster={poster}
          progress={{ step: stepFor('usecase'), total: 5 }}
          onBack={() => setPhase('signup')}
        >
          <QuestionPanel
            titleTop="How will you use"
            titleBottom="Leverage?"
            helper="Sets your default workspace type. You can change this later."
            canContinue={!!usecase}
            onContinue={() => setPhase('goals')}
            optionsSlot={
              <div className="grid grid-cols-2 gap-3 max-w-[520px] mx-auto">
                <OptionCard
                  icon={<PersonalIcon size={18} />}
                  title="For a solo practice"
                  description="Just me and my agents."
                  selected={usecase === 'solo'}
                  onSelect={() => setUsecase('solo')}
                />
                <OptionCard
                  icon={<TeamIcon size={18} />}
                  title="For my company"
                  description="Shared computer for the team."
                  selected={usecase === 'team'}
                  onSelect={() => setUsecase('team')}
                />
              </div>
            }
          />
        </OnboardingShell>
      )}

      {phase === 'goals' && (
        <OnboardingShell
          poster={poster}
          progress={{ step: stepFor('goals'), total: 5 }}
          onBack={() => setPhase('usecase')}
        >
          <QuestionPanel
            titleTop="What do you want"
            titleBottom="to accomplish first?"
            helper="We'll tailor your first agents and skills to this."
            canContinue={!!goal}
            onContinue={() => setPhase('exp')}
            optionsSlot={
              <div className="grid grid-cols-2 gap-3 max-w-[560px] mx-auto">
                <OptionCard
                  icon={<AutomateIcon size={18} />}
                  title="Automate client work"
                  description="Email, invoices, follow-ups."
                  selected={goal === 'automate'}
                  onSelect={() => setGoal('automate')}
                />
                <OptionCard
                  icon={<DraftIcon size={18} />}
                  title="Draft proposals & docs"
                  description="From past work and inbox context."
                  selected={goal === 'draft'}
                  onSelect={() => setGoal('draft')}
                />
                <OptionCard
                  icon={<ResearchIcon size={18} />}
                  title="Research & summarize"
                  description="Long docs, calls, threads."
                  selected={goal === 'research'}
                  onSelect={() => setGoal('research')}
                />
                <OptionCard
                  icon={<BackgroundAgentIcon size={18} />}
                  title="Run background agents"
                  description="Watch inbox, index code, keep notes."
                  selected={goal === 'agents'}
                  onSelect={() => setGoal('agents')}
                />
                <OptionCard
                  icon={<MigrateIcon size={18} />}
                  title="Move off ChatGPT / Claude"
                  description="Bring my sessions to one place."
                  selected={goal === 'migrate'}
                  onSelect={() => setGoal('migrate')}
                />
                <OptionCard
                  icon={<ExploreIcon size={18} />}
                  title="Just exploring"
                  description="Show me what this can do."
                  selected={goal === 'explore'}
                  onSelect={() => setGoal('explore')}
                />
              </div>
            }
          />
        </OnboardingShell>
      )}

      {phase === 'exp' && (
        <OnboardingShell
          poster={poster}
          progress={{ step: stepFor('exp'), total: 5 }}
          onBack={() => setPhase('goals')}
        >
          <QuestionPanel
            titleTop="How familiar are you"
            titleBottom="with AI agents?"
            helper="We'll match the defaults to your comfort level."
            canContinue={!!expLevel}
            onContinue={() => setPhase('tools')}
            optionsSlot={
              <div className="grid grid-cols-2 gap-3 max-w-[520px] mx-auto">
                <OptionCard
                  icon={<Level1Icon size={20} />}
                  title="New to this"
                  description="Guided setup, presets on."
                  selected={expLevel === 'new'}
                  onSelect={() => setExpLevel('new')}
                />
                <OptionCard
                  icon={<Level2Icon size={20} />}
                  title="I've used ChatGPT"
                  description="I write prompts. Not much more."
                  selected={expLevel === 'chatgpt'}
                  onSelect={() => setExpLevel('chatgpt')}
                />
                <OptionCard
                  icon={<Level3Icon size={20} />}
                  title="I use Cursor daily"
                  description="I write agent flows and skills."
                  selected={expLevel === 'cursor'}
                  onSelect={() => setExpLevel('cursor')}
                />
                <OptionCard
                  icon={<Level4Icon size={20} />}
                  title="I run agents at work"
                  description="MCPs, CI, background loops."
                  selected={expLevel === 'expert'}
                  onSelect={() => setExpLevel('expert')}
                />
              </div>
            }
          />
        </OnboardingShell>
      )}

      {phase === 'tools' && (
        <OnboardingShell
          poster={poster}
          progress={{ step: stepFor('tools'), total: 5 }}
          onBack={() => setPhase('exp')}
        >
          <QuestionPanel
            titleTop="Which tools do you want"
            titleBottom="on your computer?"
            helper="You can add more later. We'll only ask permission once."
            canContinue={tools.length > 0}
            continueLabel="Connect"
            onContinue={() => {
              setPhase('connect');
              setConnectSubPhase('idle');
              setLinkStep(-1);
            }}
            optionsSlot={
              <div className="flex flex-wrap gap-2 justify-center max-w-[540px] mx-auto">
                {(
                  [
                    { id: 'gmail', label: 'Gmail', icon: <MailIcon /> },
                    { id: 'linear', label: 'Linear', icon: <KanbanIcon /> },
                    { id: 'notion', label: 'Notion', icon: <DocIcon /> },
                    { id: 'cursor', label: 'Cursor', icon: <TerminalIcon /> },
                    { id: 'slack', label: 'Slack', icon: <SlackIcon /> },
                    { id: 'inbox', label: 'Superhuman', icon: <InboxIcon /> },
                    { id: 'gcal', label: 'Google Calendar', icon: <CalendarIcon /> },
                    { id: 'github', label: 'GitHub', icon: <CodeIcon /> },
                    { id: 'drive', label: 'Drive', icon: <FolderIcon /> },
                    { id: 'zapier', label: 'Zapier', icon: <CogIcon /> },
                    { id: 'sparks', label: 'ChatGPT sessions', icon: <SparklesIcon /> },
                    { id: 'agents', label: 'Custom agents', icon: <RobotIcon /> },
                    { id: 'voice', label: 'Voice', icon: <MicIcon /> },
                  ] as const
                ).map((t) => (
                  <OptionPill
                    key={t.id}
                    icon={t.icon}
                    label={t.label}
                    selected={tools.includes(t.id)}
                    onSelect={() =>
                      setTools((cur) =>
                        cur.includes(t.id)
                          ? cur.filter((x) => x !== t.id)
                          : [...cur, t.id],
                      )
                    }
                  />
                ))}
              </div>
            }
          />
        </OnboardingShell>
      )}

      {phase === 'connect' && (
        <OnboardingShell
          poster={poster}
          progress={{ step: stepFor('connect'), total: 5 }}
          onBack={() => setPhase('tools')}
        >
          <ConnectPanel
            subPhase={connectSubPhase}
            linkStep={linkStep}
            copied={copied}
            onCopy={() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
            onRun={() => {
              setConnectSubPhase('linking');
              setLinkStep(-1);
            }}
            onEnter={() => setPhase('prelude')}
          />
        </OnboardingShell>
      )}

      {phase === 'prelude' && (
        <main
          id="main"
          className="w-screen h-screen bg-[#08090a] font-lato flex flex-col"
        >
          <div className="flex items-center gap-2.5 px-6 py-5">
            <span className="text-[11px] font-bold tracking-[0.18em] text-[#a5a9b0]">
              LEVERAGE COMPUTER
            </span>
          </div>

          <div className="flex-1 flex items-center justify-center px-6 relative">
            {beat < BEATS.length && (
              <button
                onClick={() => setBeat((b) => b + 1)}
                className="w-full h-full flex flex-col items-center justify-center gap-5 cursor-default"
              >
                <span
                  key={`dot-${beat}`}
                  className="w-2 h-2 rounded-full bg-[#3daa7c] animate-pulse lv-fade-in"
                />
                <span
                  key={`big-${beat}`}
                  className="lv-fade-in text-[30px] font-bold text-white tracking-tight text-center max-w-[560px] leading-tight"
                >
                  {BEATS[beat].big}
                </span>
                {BEATS[beat].small === 'tools' ? (
                  <span key={`tools-${beat}`} className="lv-fade-in">
                    <ToolRow size={20} />
                  </span>
                ) : (
                  BEATS[beat].small && (
                    <span
                      key={`small-${beat}`}
                      className="lv-fade-in text-[13px] font-mono text-[#a5a9b0]"
                    >
                      {BEATS[beat].small}
                    </span>
                  )
                )}
                <span className="absolute bottom-8 text-[11px] text-[#a5a9b0]">
                  click to continue
                </span>
              </button>
            )}
          </div>
        </main>
      )}
    </>
  );
}

/* ─────────────────────  Connect step content  ───────────────────── */

const ConnectPanel = ({
  subPhase,
  linkStep,
  copied,
  onCopy,
  onRun,
  onEnter,
}: {
  subPhase: 'idle' | 'linking' | 'ready';
  linkStep: number;
  copied: boolean;
  onCopy: () => void;
  onRun: () => void;
  onEnter: () => void;
}) => (
  <div className="flex-1 min-h-0 flex flex-col justify-center max-w-[560px] mx-auto w-full">
    <h1 className="text-center text-[26px] sm:text-[30px] font-[900] tracking-[-0.01em] leading-[1.15]">
      <span className="block text-white">Now connect your</span>
      <span className="block text-white/45">machine to boring-vm.</span>
    </h1>

    <div className="mt-8 w-full rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden">
      <div className="flex items-center gap-3 px-4 py-3.5 font-mono text-[13.5px] text-white/90">
        <span className="text-white/45">$</span>
        <span className="flex-1 text-left">npx leverage connect</span>
        <button
          onClick={onCopy}
          className="text-[11px] font-lato text-white/50 hover:text-white"
        >
          {copied ? 'copied ✓' : 'copy'}
        </button>
      </div>

      {subPhase !== 'idle' && (
        <div className="lv-panel-reveal border-t border-white/8 px-4 py-[7px] flex flex-col">
          {LINK_STEPS.map((s, i) => (
            <div
              key={s.label}
              data-visible={linkStep >= i}
              className="lv-step"
            >
              <div className="lv-step-track">
                <div className="flex items-center gap-2.5 text-left py-[5px]">
                  <StepIcon icon={s.icon} />
                  <span className="text-[13px] text-white/85">{s.label}</span>
                  <span className="ml-auto inline-flex items-center text-[#3daa7c]">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
                      <path
                        d="M3.5 8.4 6.6 11.5 12.5 4.7"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          ))}
          <div
            data-visible={subPhase === 'linking' && linkStep < LINK_STEPS.length - 1}
            className="lv-step"
          >
            <div className="lv-step-track">
              <div className="flex items-center gap-2.5 py-[5px]">
                <span className="relative inline-flex w-[17px] h-[17px] items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 16 16" className="animate-spin" aria-hidden>
                    <circle cx="8" cy="8" r="6" stroke="rgba(255,255,255,0.15)" strokeWidth="2" fill="none" />
                    <path
                      d="M14 8a6 6 0 0 0-6-6"
                      stroke="#e4f222"
                      strokeWidth="2"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </span>
                <span className="text-[13px] text-white/55">connecting…</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>

    <div className="mt-8 flex flex-col items-center gap-3">
      {subPhase === 'idle' && (
        <button
          onClick={onRun}
          className="h-10 min-w-[130px] px-6 rounded-full bg-[#e4f222] text-black text-[13.5px] font-bold active:scale-[0.96]"
          style={{ transitionProperty: 'transform', transitionDuration: '160ms' }}
        >
          Run command
        </button>
      )}
      {subPhase === 'ready' && (
        <button
          onClick={onEnter}
          className="lv-fade-in h-10 min-w-[130px] px-6 rounded-full bg-[#e4f222] text-black text-[13.5px] font-bold active:scale-[0.96]"
          style={{ transitionProperty: 'transform', transitionDuration: '160ms' }}
        >
          Enter your workspace →
        </button>
      )}
      <p className="text-[12px] text-white/40 text-center">
        Your files stay yours. Private until you share.
      </p>
    </div>
  </div>
);
