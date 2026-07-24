'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import {
  CursorLogo,
  GmailLogo,
  LinearLogo,
  NotionLogo,
  ToolRow,
} from '@/components/leverage/ToolLogos';

/*
  Onboarding. One screen, one command, click-driven.
  Copy rule: short sentences. Plain words. No orphans.
*/

const Logo = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 12 12">
    <path d="M2 10 L2 7 Q2 2 7 2 L10 2 L10 5 Q10 10 5 10 Z" fill="#fff" />
  </svg>
);

const LINK_STEPS = [
  { label: 'anis@macbook-pro linked', icon: 'machine' },
  { label: 'Gmail connected', icon: 'gmail' },
  { label: 'Linear connected', icon: 'linear' },
  { label: 'Notion connected', icon: 'notion' },
  { label: 'Cursor connected', icon: 'cursor' },
  { label: '142 sessions · 9 skills · 3 automations → boring-vm', icon: 'machine' },
];

const StepIcon = ({ icon }: { icon: string }) => {
  if (icon === 'gmail') return <GmailLogo size={17} />;
  if (icon === 'linear') return <LinearLogo size={17} />;
  if (icon === 'notion') return <NotionLogo size={17} />;
  if (icon === 'cursor') return <CursorLogo size={17} />;
  return (
    <span className="inline-flex items-center justify-center w-[17px] h-[17px] rounded-[5px] bg-[#161718] border border-[#33363b]">
      <Logo size={9} />
    </span>
  );
};

const BEATS = [
  { big: 'The Boring Company has its own computer now.', small: 'boring-vm · always on' },
  { big: 'Your agents live there. Your tools are connected.', small: 'tools' },
  { big: 'Welcome in.', small: '' },
];

export default function Onboarding() {
  const router = useRouter();
  const [phase, setPhase] = useState<'idle' | 'linking' | 'ready' | 'prelude'>('idle');
  const [linkStep, setLinkStep] = useState(-1);
  const [beat, setBeat] = useState(0);
  const [copied, setCopied] = useState(false);

  /* linking: each connection lands, one by one */
  useEffect(() => {
    if (phase !== 'linking') return;
    if (linkStep >= LINK_STEPS.length - 1) {
      const t = setTimeout(() => setPhase('ready'), 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setLinkStep((s) => s + 1), 620);
    return () => clearTimeout(t);
  }, [phase, linkStep]);

  /* prelude: three beats, click to skip ahead */
  useEffect(() => {
    if (phase !== 'prelude') return;
    if (beat >= BEATS.length) {
      router.push('/client');
      return;
    }
    const t = setTimeout(
      () => setBeat((b) => b + 1),
      beat === BEATS.length - 1 ? 1700 : 2300
    );
    return () => clearTimeout(t);
  }, [phase, beat, router]);

  return (
    <div className="w-screen h-screen flex flex-col bg-[#08090a] font-lato">
      <div className="flex items-center gap-2.5 px-6 py-5">
        <Logo size={16} />
        <span className="text-[11px] font-bold tracking-[0.18em] text-[#8a8f98]">
          LEVERAGE COMPUTER
        </span>
        <button
          onClick={() => router.push('/client')}
          className="ml-auto text-[12px] text-[#8a8f98] hover:text-white"
        >
          Skip (prototype)
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 relative">
        {phase !== 'prelude' && (
          <div className="w-full max-w-[520px] flex flex-col items-center gap-6 text-center">
            <Logo size={30} />
            <div>
              <h1 className="text-[30px] font-bold text-white tracking-tight leading-tight">
                Your company gets its own&nbsp;computer.
              </h1>
              <p className="text-[15px] text-[#8a8f98] mt-3">
                One command moves your work&nbsp;in.
              </p>
            </div>

            <div className="w-full rounded-xl border border-[#23252a] bg-[#0f1011] overflow-hidden">
              <div className="flex items-center gap-3 px-4 py-3.5 font-mono text-[14px] text-[#e5e5e6]">
                <span className="text-[#62666d]">$</span>
                <span className="flex-1 text-left">npx leverage connect</span>
                <button
                  onClick={() => {
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1500);
                  }}
                  className="text-[11px] font-lato text-[#8a8f98] hover:text-white"
                >
                  {copied ? 'copied ✓' : 'copy'}
                </button>
              </div>

              {phase !== 'idle' && (
                <div className="border-t border-[#23252a] px-4 py-3 flex flex-col gap-2.5">
                  {LINK_STEPS.slice(0, linkStep + 1).map((s) => (
                    <div
                      key={s.label}
                      className="lv-fade-in flex items-center gap-2.5 text-left"
                    >
                      <StepIcon icon={s.icon} />
                      <span className="text-[13px] text-[#d0d6e0]">
                        {s.label}
                      </span>
                      <span className="ml-auto text-[12px] font-mono text-[#27a644]">
                        ✓
                      </span>
                    </div>
                  ))}
                  {phase === 'linking' && linkStep < LINK_STEPS.length - 1 && (
                    <div className="flex items-center gap-2.5">
                      <span className="w-[17px] h-[17px] rounded-[5px] bg-[#161718] border border-[#33363b] animate-pulse" />
                      <span className="text-[13px] text-[#62666d]">
                        connecting…
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {phase === 'idle' && (
              <button
                onClick={() => setPhase('linking')}
                className="h-10 px-5 rounded-md bg-[#e4f222] text-black text-[14px] font-bold"
              >
                I ran it
              </button>
            )}
            {phase === 'ready' && (
              <button
                onClick={() => setPhase('prelude')}
                className="lv-fade-in h-10 px-5 rounded-md bg-[#e4f222] text-black text-[14px] font-bold"
              >
                Enter your workspace →
              </button>
            )}

            <p className="text-[12.5px] text-[#62666d]">
              Your files stay yours. Private until you&nbsp;share.
            </p>
          </div>
        )}

        {phase === 'prelude' && beat < BEATS.length && (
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
                  className="lv-fade-in text-[13px] font-mono text-[#62666d]"
                >
                  {BEATS[beat].small}
                </span>
              )
            )}
            <span className="absolute bottom-8 text-[11px] text-[#383b3f]">
              click to continue
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
