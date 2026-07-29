/*
  The onboarding page-frame.

  Two columns:
   - Left: Poster panel (rounded 24px, small outer pad — matches reference)
   - Right: content area with progress dots (top center), optional back
     button (top-left) and optional close (top-right)

  The layout mirrors the Higgsfield-style multi-step flow. The shell is
  presentation-only; step-specific content is passed as `children`.

  better-ui principles applied here:
   - Concentric radii (frame 24px, chrome 12px, inner cards 10px)
   - 1px image outline on the poster (see Poster.tsx)
   - Progress dots use color + width for state (not just opacity)
   - Back/close are icon-only with accessible names
*/

'use client';

import clsx from 'clsx';
import { ReactNode } from 'react';

import Chevron from '@/components/icons/Chevron';
import Close from '@/components/icons/Close';

interface Props {
  poster: ReactNode;
  progress?: { step: number; total: number } | null;
  onBack?: () => void;
  onClose?: () => void;
  children: ReactNode;
  /* signup screen wants a small brand mark in the top-right area of the
     right panel; other steps don't. */
  brandMark?: ReactNode;
}

const OnboardingShell = ({
  poster,
  progress,
  onBack,
  onClose,
  brandMark,
  children,
}: Props) => (
  <main
    id="main"
    className="w-screen h-screen bg-[#08090a] font-lato overflow-hidden flex p-2 sm:p-3"
  >
    {/* Left: poster */}
    <div className="hidden md:flex md:w-[38%] lg:w-[36%] xl:w-[34%] shrink-0 pr-1.5 lg:pr-2">
      <div className="w-full h-full">{poster}</div>
    </div>

    {/* Right: content */}
    <div className="relative flex-1 min-w-0 flex flex-col">
      {/* Top bar: back left · progress center · close/brand right */}
      <div className="h-12 shrink-0 px-4 flex items-center">
        <div className="w-24 flex items-center">
          {onBack && (
            <button
              onClick={onBack}
              aria-label="Go back"
              className="h-8 w-8 inline-flex items-center justify-center rounded-full hover:bg-white/6 active:scale-[0.96] text-white/60 hover:text-white"
              style={{ transitionProperty: 'transform, color, background-color', transitionDuration: '160ms' }}
            >
              <Chevron direction="left" size={16} />
            </button>
          )}
        </div>
        <div className="flex-1 flex items-center justify-center">
          {progress && (
            <ProgressDots step={progress.step} total={progress.total} />
          )}
        </div>
        <div className="w-24 flex items-center justify-end">
          {brandMark}
          {onClose && (
            <button
              onClick={onClose}
              aria-label="Close"
              className="h-8 w-8 inline-flex items-center justify-center rounded-full bg-white/6 hover:bg-white/10 active:scale-[0.96] text-white/70 hover:text-white"
              style={{ transitionProperty: 'transform, color, background-color', transitionDuration: '160ms' }}
            >
              <Close color="currentColor" size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 min-h-0 flex flex-col items-stretch px-6 lg:px-10 xl:px-16 pb-6">
        {children}
      </div>
    </div>
  </main>
);

/* ─────────────────────────  Progress dots  ───────────────────────── */

const ProgressDots = ({ step, total }: { step: number; total: number }) => {
  return (
    <div className="flex items-center gap-1.5" role="progressbar" aria-valuenow={step} aria-valuemin={1} aria-valuemax={total}>
      {Array.from({ length: total }).map((_, i) => {
        const idx = i + 1;
        const past = idx < step;
        const active = idx === step;
        return (
          <span
            key={i}
            aria-hidden
            className={clsx(
              'block h-[3px] rounded-full transition-[width,background-color] duration-300 ease-out',
              active
                ? 'w-[26px] bg-[#e4f222]'
                : past
                ? 'w-[18px] bg-[#e4f222]/70'
                : 'w-[18px] bg-white/25',
            )}
          />
        );
      })}
    </div>
  );
};

export default OnboardingShell;
