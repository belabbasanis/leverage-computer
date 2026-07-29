/*
  Left-side visual for the onboarding flow.

  One frame, many variants. Each variant renders a stylized "product moment"
  that matches the step's question — not stock photography, because the brand
  is about a company's own computer, not lifestyle. Everything is SVG so it
  stays crisp at any density and swaps color with the theme.

  Reference: the Higgsfield onboarding lays a large rounded image against a
  dark canvas with a small pad on the outer edges. We match that exact
  chrome: 24px radius, ~8-10px outer pad, subtle 1px inner outline on the
  frame (better-ui: image outlines).
*/

import clsx from 'clsx';
import { ReactNode } from 'react';

import {
  CursorLogo,
  GmailLogo,
  LinearLogo,
  NotionLogo,
} from '@/components/leverage/BrandIcons';

export type PosterVariant =
  | 'signup'
  | 'usecase'
  | 'goals'
  | 'experience'
  | 'tools'
  | 'welcome';

interface PosterProps {
  variant: PosterVariant;
  /* signup-only overlays */
  productTag?: string;
  title?: string;
  subtitle?: string;
  tabs?: string[];
  activeTab?: string;
  onTabClick?: (tab: string) => void;
  className?: string;
}

const BG_BY_VARIANT: Record<PosterVariant, string> = {
  signup:
    'radial-gradient(120% 90% at 30% 20%, #1a1d21 0%, #0a0b0c 55%, #060708 100%)',
  usecase:
    'radial-gradient(120% 90% at 70% 30%, #14161a 0%, #0a0b0c 60%, #060708 100%)',
  goals:
    'radial-gradient(140% 100% at 40% 80%, #16181c 0%, #0a0b0c 55%, #060708 100%)',
  experience:
    'radial-gradient(120% 100% at 80% 20%, #17191d 0%, #0a0b0c 60%, #060708 100%)',
  tools:
    'radial-gradient(120% 90% at 20% 80%, #16181c 0%, #0a0b0c 55%, #060708 100%)',
  welcome:
    'radial-gradient(90% 70% at 50% 55%, #1a2f22 0%, #0a0b0c 65%, #060708 100%)',
};

const Poster = ({
  variant,
  productTag,
  title,
  subtitle,
  tabs,
  activeTab,
  onTabClick,
  className,
}: PosterProps) => {
  return (
    <div
      className={clsx(
        'relative h-full w-full overflow-hidden rounded-[24px]',
        className,
      )}
      style={{ background: BG_BY_VARIANT[variant] }}
    >
      {/* 1px inner outline per better-ui image-outline principle */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[24px]"
        style={{
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.06)',
        }}
      />

      {/* ambient accent glow (varies by variant to give each step a color feel) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          background:
            variant === 'welcome'
              ? 'radial-gradient(50% 50% at 50% 50%, #3daa7c 0%, transparent 60%)'
              : variant === 'signup'
              ? 'radial-gradient(60% 45% at 65% 30%, #e4f222 0%, transparent 60%)'
              : 'radial-gradient(60% 45% at 20% 20%, #6366f1 0%, transparent 65%)',
        }}
      />

      {/* per-variant art */}
      <PosterArt variant={variant} />

      {/* signup-only overlays */}
      {variant === 'signup' && (
        <>
          {productTag && (
            <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white/8 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-white/85 border border-white/10">
              <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden>
                <path
                  d="M6 1 11 6 6 11 1 6Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </svg>
              {productTag}
            </span>
          )}

          <div className="absolute left-6 right-6 bottom-16 text-left">
            {title && (
              <div className="text-[26px] font-[900] tracking-[-0.01em] text-white leading-tight">
                {title}
              </div>
            )}
            {subtitle && (
              <div className="mt-1.5 text-[12.5px] leading-relaxed text-white/60 max-w-[320px]">
                {subtitle}
              </div>
            )}
          </div>

          {tabs && tabs.length > 0 && (
            <div className="absolute left-6 right-6 bottom-5 flex gap-5 overflow-hidden">
              {tabs.map((t) => {
                const active = t === activeTab;
                return (
                  <button
                    key={t}
                    onClick={() => onTabClick?.(t)}
                    className={clsx(
                      'relative pb-2 text-[11.5px] font-bold uppercase tracking-[0.02em] whitespace-nowrap',
                      active ? 'text-white' : 'text-white/40 hover:text-white/70',
                    )}
                    style={{ transitionProperty: 'color', transitionDuration: '180ms' }}
                  >
                    {t}
                    <span
                      aria-hidden
                      className="absolute left-0 right-0 -bottom-px h-[2px] rounded-full"
                      style={{
                        background: active ? '#fff' : 'transparent',
                      }}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
};

/* ─────────────────────────  Per-variant art  ───────────────────────── */

const PosterArt = ({ variant }: { variant: PosterVariant }) => {
  switch (variant) {
    case 'signup':
      return <SignupArt />;
    case 'usecase':
      return <UsecaseArt />;
    case 'goals':
      return <GoalsArt />;
    case 'experience':
      return <ExperienceArt />;
    case 'tools':
      return <ToolsArt />;
    case 'welcome':
      return <WelcomeArt />;
  }
};

/* A mock terminal window for the sign-up "product tile" moment. */
const SignupArt = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="w-[76%] max-w-[420px] rounded-xl border border-white/10 bg-black/40 backdrop-blur-sm overflow-hidden shadow-2xl">
      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/8 bg-white/[0.02]">
        <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
        <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
        <span className="w-2 h-2 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-[10.5px] font-mono text-white/40">
          boring-vm — ~
        </span>
      </div>
      <div className="px-4 py-3 font-mono text-[11.5px] leading-[1.7]">
        <div className="text-white/50">
          <span className="text-[#e4f222]">➜</span> uptime
        </div>
        <div className="text-white/80">14 days, 3 hours · load 0.14</div>
        <div className="text-white/50 mt-2">
          <span className="text-[#e4f222]">➜</span> agents ls
        </div>
        <div className="text-white/80">
          <span className="text-[#3daa7c]">●</span> drafter · idle
        </div>
        <div className="text-white/80">
          <span className="text-[#3daa7c]">●</span> router · idle
        </div>
        <div className="text-white/80">
          <span className="text-[#3daa7c]">●</span> triage · watching mail
        </div>
        <div className="text-white/50 mt-2 flex items-center gap-1">
          <span className="text-[#e4f222]">➜</span>
          <span className="inline-block w-[7px] h-[13px] bg-white/70 animate-pulse" />
        </div>
      </div>
    </div>
  </div>
);

/* Two abstract "who-are-you" panels: solo vs cluster. */
const UsecaseArt = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <svg viewBox="0 0 200 140" className="w-[72%] max-w-[360px]" aria-hidden>
      <defs>
        <radialGradient id="soloG" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e4f222" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#e4f222" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="teamG" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* solo */}
      <circle cx="60" cy="70" r="42" fill="url(#soloG)" />
      <circle
        cx="60"
        cy="70"
        r="9"
        fill="#fff"
        opacity="0.9"
      />
      {/* team */}
      <circle cx="145" cy="70" r="42" fill="url(#teamG)" />
      <g fill="#fff" opacity="0.9">
        <circle cx="130" cy="65" r="6" />
        <circle cx="150" cy="58" r="6" />
        <circle cx="160" cy="75" r="6" />
        <circle cx="140" cy="82" r="6" />
      </g>
      {/* connection lines in team */}
      <g stroke="#fff" strokeWidth="0.8" opacity="0.35">
        <line x1="130" y1="65" x2="150" y2="58" />
        <line x1="150" y1="58" x2="160" y2="75" />
        <line x1="160" y1="75" x2="140" y2="82" />
        <line x1="140" y1="82" x2="130" y2="65" />
        <line x1="130" y1="65" x2="160" y2="75" />
        <line x1="150" y1="58" x2="140" y2="82" />
      </g>
    </svg>
  </div>
);

/* File tree with active draft — matches the product's "work lives in files" metaphor. */
const GoalsArt = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="w-[74%] max-w-[380px] rounded-xl border border-white/10 bg-black/40 backdrop-blur-sm overflow-hidden shadow-2xl">
      <div className="px-4 py-3 font-mono text-[11.5px] leading-[1.75]">
        <div className="text-white/40">clients/</div>
        <div className="text-white/70 pl-3">meridian/</div>
        <div className="text-white/85 pl-6 flex items-center gap-1.5">
          <span className="w-1 h-1 rounded-full bg-[#e4f222] animate-pulse" />
          proposal-draft.md
        </div>
        <div className="text-white/50 pl-6">email-thread.eml</div>
        <div className="text-white/50 pl-6">pricing/2025-bids.md</div>
        <div className="text-white/40 mt-2">agents/</div>
        <div className="text-white/70 pl-3">drafter/</div>
        <div className="text-white/50 pl-6">system.md</div>
        <div className="text-white/50 pl-6">memory.json</div>
      </div>
    </div>
  </div>
);

/* Four ascending signal bars for the "how experienced?" step. */
const ExperienceArt = () => (
  <div className="absolute inset-0 flex items-end justify-center pb-[38%]">
    <svg viewBox="0 0 200 120" className="w-[68%] max-w-[340px]" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect
            x={20 + i * 45}
            y={100 - (i + 1) * 20}
            width="30"
            height={(i + 1) * 20}
            rx="4"
            fill="#fff"
            opacity={0.1 + i * 0.18}
          />
        </g>
      ))}
      <line x1="0" y1="100" x2="200" y2="100" stroke="#fff" strokeOpacity="0.1" strokeWidth="1" />
    </svg>
  </div>
);

/* Cluster of connected tools — the "which do you use?" step. */
const ToolsArt = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="relative w-[62%] max-w-[300px] aspect-square">
      {/* orbit rings */}
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full" aria-hidden>
        <circle cx="100" cy="100" r="80" fill="none" stroke="#fff" strokeOpacity="0.06" strokeWidth="1" />
        <circle cx="100" cy="100" r="50" fill="none" stroke="#fff" strokeOpacity="0.08" strokeWidth="1" />
      </svg>
      {/* logos placed on orbits */}
      <div className="absolute inset-0">
        <span className="absolute" style={{ left: '10%', top: '32%', transform: 'scale(1.6)' }}>
          <GmailLogo size={22} />
        </span>
        <span className="absolute" style={{ left: '68%', top: '18%', transform: 'scale(1.6)' }}>
          <LinearLogo size={22} />
        </span>
        <span className="absolute" style={{ left: '72%', top: '62%', transform: 'scale(1.6)' }}>
          <NotionLogo size={22} />
        </span>
        <span className="absolute" style={{ left: '18%', top: '68%', transform: 'scale(1.6)' }}>
          <CursorLogo size={22} />
        </span>
        {/* center: the machine */}
        <span
          className="absolute inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] backdrop-blur-sm"
          style={{ left: '38%', top: '38%', width: '24%', height: '24%' }}
        >
          <svg width="60%" height="60%" viewBox="0 0 12 12">
            <path d="M2 10 L2 7 Q2 2 7 2 L10 2 L10 5 Q10 10 5 10 Z" fill="#e4f222" />
          </svg>
        </span>
      </div>
    </div>
  </div>
);

const WelcomeArt = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="w-24 h-24 rounded-full bg-[#3daa7c33] flex items-center justify-center animate-pulse">
      <div className="w-3 h-3 rounded-full bg-[#3daa7c]" />
    </div>
  </div>
);

export default Poster;

/* Utility re-export so callers can pass icons into other step content. */
export type { ReactNode };
