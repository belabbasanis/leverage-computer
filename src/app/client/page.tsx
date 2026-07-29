'use client';
import {
  KeyboardEvent,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

import { AppContext } from '@/lib/app-context';
import AgentMessage from '@/components/leverage/AgentMessage';
import MachinePanel from '@/components/leverage/MachinePanel';
import Reveal from '@/components/leverage/Reveal';
import { GmailLogo, ToolRow } from '@/components/leverage/ToolLogos';
import Desktop from '@/components/icons/Desktop';
import Hash from '@/components/icons/Hash';
import Headphones from '@/components/icons/Headphones';
import IconButton from '@/components/IconButton';
import Plus from '@/components/icons/Plus';
import Send from '@/components/icons/Send';
import UserAdd from '@/components/icons/UserAdd';
import {
  DM_CHANNEL,
  EMAIL,
  makeWorkspace,
  MERIDIAN_CHANNEL,
  SEEDED_CHANNEL_INTRO,
} from '@/lib/mock';

/*
  The first-run spine, all in one thread:
  the client email lands in the chat → you answer it right there →
  a second agent joins the same thread and drafts the proposal.
  No app-switching. No terminal. The chat is the surface.
*/

type UserMsg = { id: number; text: string };

const DrafterAvatar = (
  <span className="mt-0.5 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#2b2d63] border border-[#6366f166] text-[15px] font-bold text-[#c7cafc] shrink-0">
    D
  </span>
);

const Page = () => {
  const {
    channel,
    setChannel,
    setWorkspace,
    workspace,
    dmUnread,
    setDmUnread,
    setProcesses,
    setActivity,
    setTree,
    tree,
    showMachine,
    setShowMachine,
  } = useContext(AppContext);

  const [stage, setStage] = useState(0); // 1 welcome · 2 the email
  const [replied, setReplied] = useState(false);
  const [startChoice, setStartChoice] = useState<string | null>(null);
  const [drafterStage, setDrafterStage] = useState(0); // 1 joined · 2 reading · 3 price q
  const [price, setPrice] = useState<string | null>(null);
  const [userMsgs, setUserMsgs] = useState<UserMsg[]>([]);
  const [draft, setDraft] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const isDm = channel.id === DM_CHANNEL.id;

  useEffect(() => {
    const a = setTimeout(() => setStage(1), 900);
    const b = setTimeout(() => setStage(2), 2400);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  useEffect(() => {
    if (isDm && dmUnread !== 0) setDmUnread(0);
  }, [isDm, dmUnread, setDmUnread]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 999999, behavior: 'smooth' });
  }, [stage, replied, startChoice, drafterStage, price, userMsgs, channel.id]);

  const startWork = (a: string) => {
    setStartChoice(a);
    if (a !== 'Start the work') return;
    /* the work becomes real, visible things — in the same thread,
       on the machine, and as a channel holding the files */
    setWorkspace(makeWorkspace([...workspace.channels, MERIDIAN_CHANNEL]));
    setProcesses((prev) => [
      ...prev,
      { name: 'meridian › proposal', meta: 'drafting', done: false },
    ]);
    setTree([
      ...tree,
      { name: 'clients/meridian/proposal-draft.md', kind: 'file', active: true },
    ]);
    setActivity('drafting proposal · clients/meridian/proposal-draft.md');
    setTimeout(() => setDrafterStage(1), 700);
    setTimeout(() => setDrafterStage(2), 1800);
    setTimeout(() => setDrafterStage(3), 3400);
  };

  const sendDraft = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter' || !draft.trim()) return;
    setUserMsgs((m) => [...m, { id: Date.now(), text: draft.trim() }]);
    setDraft('');
  };

  const seeded = SEEDED_CHANNEL_INTRO[channel.name];

  return (
    <main id="main" className="channel w-full h-full flex flex-col bg-[#1a1d21]">
      <div className="flex flex-1 min-h-0">
        {/* main column */}
        <div className="relative flex-1 min-w-0 flex flex-col">
          {/* header */}
          <div className="h-[49px] px-4 flex items-center gap-2 border-b border-[#797c814d] shrink-0">
            {isDm ? (
              <>
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#161718] border border-[#33363b]">
                  <svg width="11" height="11" viewBox="0 0 12 12">
                    <path
                      d="M2 10 L2 7 Q2 2 7 2 L10 2 L10 5 Q10 10 5 10 Z"
                      fill="#fff"
                    />
                  </svg>
                </span>
                <span className="text-[16px] font-[900] text-white">
                  Leverage
                </span>
                <span className="hidden md:inline text-[12px] text-[#a5a9b0]">
                  your workspace agent · runs on boring-vm
                </span>
              </>
            ) : (
              <>
                <Hash size={18} color="var(--primary)" />
                <span className="text-[16px] font-[900] text-white">
                  {channel.name}
                </span>
              </>
            )}
            <div className="ml-auto flex items-center gap-1">
              <IconButton label="Invite people" icon={<UserAdd color="var(--secondary)" />} />
              <IconButton label="Start huddle" icon={<Headphones color="var(--secondary)" />} />
              <button
                onClick={() => setShowMachine(!showMachine)}
                title="Toggle machine panel"
                className={`h-8 px-2 rounded-md inline-flex items-center gap-1.5 border text-[12px] font-bold ${
                  showMachine
                    ? 'border-[#3daa7c66] text-[#3daa7c]'
                    : 'border-[#797c814d] text-sidebar-gray hover:bg-hover-gray'
                }`}
              >
                <Desktop
                  size={15}
                  color={showMachine ? '#3daa7c' : 'var(--secondary)'}
                />
                vm
              </button>
            </div>
          </div>

          {/* messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto py-4 flex flex-col gap-1"
          >
            {isDm ? (
              <>
                <div className="px-5 pb-3 mb-2 border-b border-[#797c814d]">
                  <h1 className="text-[17px] font-[900] text-white">
                    Leverage
                  </h1>
                  <p className="text-[13px] leading-relaxed text-[#a5a9b0] mt-1 max-w-[560px]">
                    Your workspace agent. It runs on your company&apos;s
                    computer. Everything it does is visible.
                  </p>
                </div>

                {stage >= 1 && (
                  <Reveal>
                    <AgentMessage time="9:41 AM">
                      Welcome, Anis. Your work now lives on{' '}
                      <b className="text-white">boring-vm</b> — your
                      company&apos;s own computer. It runs all the time. Your
                      tools are connected:
                      <span className="block mt-2.5">
                        <ToolRow size={18} />
                      </span>
                    </AgentMessage>
                  </Reveal>
                )}

                {/* ── the email, in the thread ── */}
                {stage >= 2 && (
                  <Reveal>
                    <AgentMessage time="9:41 AM">
                    <b className="text-white">One new email needs you.</b>
                    <span className="block mt-2.5 max-w-[560px] rounded-lg border border-[#797c814d] bg-[#141517] overflow-hidden">
                      <span className="flex items-center gap-2.5 px-3.5 py-2.5 border-b border-[#23252a]">
                        <GmailLogo size={18} />
                        <span className="text-[13.5px] font-bold text-white">
                          {EMAIL.fromName}
                        </span>
                        <span className="text-[12px] text-[#a5a9b0]">
                          {EMAIL.fromOrg}
                        </span>
                        <span className="ml-auto text-[11px] text-[#a5a9b0]">
                          via Gmail · {EMAIL.age}
                        </span>
                      </span>
                      <span className="block px-3.5 py-3">
                        <span className="block text-[14px] font-bold text-white mb-1.5">
                          {EMAIL.subject}
                        </span>
                        {EMAIL.body.map((line) => (
                          <span
                            key={line}
                            className="block text-[13.5px] leading-relaxed text-[#b9bbbe]"
                          >
                            {line}
                          </span>
                        ))}
                      </span>
                      <span className="flex items-center gap-2 px-3.5 py-2.5 border-t border-[#23252a]">
                        {!replied ? (
                          <>
                            <button
                              onClick={() => setReplied(true)}
                              className="h-[30px] px-3 rounded-md bg-[#e4f222] text-black text-[12.5px] font-bold"
                            >
                              Reply: &quot;{EMAIL.suggestedReply}&quot;
                            </button>
                            <button className="h-[30px] px-3 rounded-md border border-[#797c814d] text-[12.5px] font-bold text-sidebar-gray hover:bg-hover-gray">
                              Edit reply
                            </button>
                          </>
                        ) : (
                          <span className="text-[12.5px] font-mono text-[#27a644]">
                            ✓ Sent from anis@boringcompany.com
                          </span>
                        )}
                      </span>
                    </span>
                    </AgentMessage>
                  </Reveal>
                )}

                {/* ── reply sent → offer to start ── */}
                {replied && (
                  <Reveal>
                    <AgentMessage
                      time="9:42 AM"
                      actions={['Start the work', 'Not now']}
                      onAction={startWork}
                      chosen={startChoice}
                    >
                      Reply sent. You promised Sarah a proposal by Friday.
                      Should we start now? I have her email and your past bids.
                    </AgentMessage>
                  </Reveal>
                )}

                {/* ── the second agent joins the same thread ── */}
                {drafterStage >= 1 && (
                  <Reveal>
                    <div className="px-5 py-1.5 text-center text-[11.5px] text-[#a5a9b0]">
                      — Drafter joined · brought pricing/2025-bids.md —
                    </div>
                  </Reveal>
                )}

                {drafterStage >= 2 && (
                  <Reveal>
                    <AgentMessage
                      time="9:42 AM"
                      name="Drafter"
                      badge="proposal agent"
                      badgeClass="text-[#a5a8f8] border-[#6366f166]"
                      avatar={DrafterAvatar}
                    >
                      On it. I read Sarah&apos;s email and your 2025 bids.
                      Outline:
                    <span className="block mt-2 max-w-[560px] rounded-md border border-[#797c814d] bg-[#141517] p-3 font-mono text-[12px] leading-relaxed">
                      <span className="block text-[#a5a9b0]">
                        clients/meridian/proposal-draft.md · drafting on
                        boring-vm
                      </span>
                      <span className="block text-[#d0d2d3] mt-1">
                        1. Scope — 4 km freight tunnel feasibility
                      </span>
                      <span className="block text-[#d0d2d3]">
                        2. Approach — 6 weeks, geotech first
                      </span>
                      <span className="block text-[#d0d2d3]">
                        3. Price — open, see below
                      </span>
                      <span className="block text-[#d0d2d3]">
                        4. Team & references
                      </span>
                    </span>
                    </AgentMessage>
                  </Reveal>
                )}

                {drafterStage >= 3 && (
                  <Reveal>
                    <AgentMessage
                      time="9:43 AM"
                      name="Drafter"
                      badge="proposal agent"
                      badgeClass="text-[#a5a8f8] border-[#6366f166]"
                      avatar={DrafterAvatar}
                      actions={['$320k — match 2025', '$380k — premium']}
                      onAction={setPrice}
                      chosen={price}
                    >
                      One call only you can make. Your 2025 Dallas bid was
                      $320k. Sarah&apos;s budget goes to $400k. Match, or go
                      premium?
                    </AgentMessage>
                  </Reveal>
                )}

                {price && (
                  <Reveal>
                    <AgentMessage
                      time="9:43 AM"
                      name="Drafter"
                      badge="proposal agent"
                      badgeClass="text-[#a5a8f8] border-[#6366f166]"
                      avatar={DrafterAvatar}
                    >
                      Locked at <b className="text-white">{price.split(' ')[0]}</b>.
                      Drafting now — watch boring-vm. Full draft in ~20 minutes.
                      Files live in{' '}
                      <button
                        onClick={() => setChannel(MERIDIAN_CHANNEL)}
                        className="font-mono text-[13px] text-[#4ec9b0] underline underline-offset-2"
                      >
                        #client-meridian
                      </button>
                      . <b className="text-white">Nothing goes to Sarah without
                      your approval.</b>
                    </AgentMessage>
                  </Reveal>
                )}

                {price && (
                  <Reveal>
                    <div className="mx-5 mt-3 max-w-[640px] rounded-lg border border-[#797c814d] bg-[#212428] p-4">
                      <div className="text-[14px] font-bold text-white">
                        Work like this is shareable.
                      </div>
                      <p className="text-[13px] leading-relaxed text-[#a5a9b0] mt-1">
                        Your first teammate arrives with all of this already in
                        their context. The email, the draft, the files.
                      </p>
                      <div className="flex gap-2 mt-3">
                        <button className="h-[30px] px-3 rounded-md bg-[#e4f222] text-black text-[13px] font-bold">
                          Invite a teammate
                        </button>
                        <button className="h-[30px] px-3 rounded-md border border-[#797c814d] text-[13px] font-bold text-sidebar-gray hover:bg-hover-gray">
                          Later
                        </button>
                      </div>
                    </div>
                  </Reveal>
                )}

                {userMsgs.map((m) => (
                  <div
                    key={m.id}
                    className="flex gap-2.5 px-5 py-2 hover:bg-[#22252a66]"
                  >
                    <span className="mt-0.5 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[rgba(239,225,245,0.25)] text-[16px] font-bold text-white shrink-0">
                      A
                    </span>
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-[15px] font-[900] text-white">
                          Anis
                        </span>
                        <span className="text-[11px] text-[#a5a9b0]">now</span>
                      </div>
                      <div className="text-[15px] leading-[1.46] text-channel-gray">
                        {m.text}
                      </div>
                    </div>
                  </div>
                ))}
              </>
            ) : (
              <>
                <div className="px-5 pb-3 mb-2 border-b border-[#797c814d]">
                  <h1 className="text-[17px] font-[900] text-white">
                    # {channel.name}
                  </h1>
                  <p className="text-[13px] leading-relaxed text-[#a5a9b0] mt-1 max-w-[560px]">
                    {channel.id === MERIDIAN_CHANNEL.id
                      ? 'The Meridian proposal lives here — files, drafts, and the email thread.'
                      : 'Built from your imported sessions. Everything below is a real file on boring-vm.'}
                  </p>
                </div>

                {channel.id === MERIDIAN_CHANNEL.id ? (
                  <AgentMessage
                    time="9:43 AM"
                    name="Drafter"
                    badge="proposal agent"
                    badgeClass="text-[#a5a8f8] border-[#6366f166]"
                    avatar={DrafterAvatar}
                  >
                    Working files for the Meridian proposal. The draft updates
                    here as I write it.
                    <span className="flex flex-wrap gap-2 mt-2.5">
                      {[
                        'email-thread.eml',
                        'pricing/2025-bids.md',
                        'clients/meridian/proposal-draft.md',
                      ].map((f) => (
                        <span
                          key={f}
                          className="font-mono text-[12px] text-[#b9bbbe] border border-[#797c814d] rounded px-2 py-0.5"
                        >
                          {f}
                        </span>
                      ))}
                    </span>
                  </AgentMessage>
                ) : (
                  seeded && (
                    <AgentMessage time="9:40 AM">
                      {seeded.text}
                      <span className="flex flex-wrap gap-2 mt-2.5">
                        {seeded.files.map((f) => (
                          <span
                            key={f}
                            className="font-mono text-[12px] text-[#b9bbbe] border border-[#797c814d] rounded px-2 py-0.5"
                          >
                            {f}
                          </span>
                        ))}
                      </span>
                    </AgentMessage>
                  )
                )}
              </>
            )}
          </div>

          {/* composer */}
          <div className="px-4 pb-4 shrink-0">
            <div className="rounded-lg border border-[#797c814d] bg-[#222529] flex items-center gap-2 px-3 py-2.5">
              <Plus color="var(--secondary)" size={18} />
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={sendDraft}
                placeholder={
                  isDm ? 'Message Leverage' : `Message #${channel.name}`
                }
                className="flex-1 bg-transparent outline-none text-[14px] text-white placeholder:text-[#a5a9b0]"
              />
              <Send color="var(--secondary)" size={16} />
            </div>
          </div>
        </div>
        <MachinePanel />
      </div>
    </main>
  );
};

export default Page;
