/*
  Right-side content for the multi-step question screens.

  Handles the shared shape: two-line heading (second line muted), grid of
  option cards or pills, footer with "Continue" button + helper text.
*/

'use client';

import clsx from 'clsx';
import { ReactNode } from 'react';

interface Props {
  titleTop: string;
  titleBottom: string;
  optionsSlot: ReactNode;
  helper?: string;
  canContinue: boolean;
  continueLabel?: string;
  onContinue: () => void;
}

const QuestionPanel = ({
  titleTop,
  titleBottom,
  optionsSlot,
  helper,
  canContinue,
  continueLabel = 'Continue',
  onContinue,
}: Props) => (
  <div className="flex-1 min-h-0 flex flex-col">
    <div className="flex-1 min-h-0 flex flex-col justify-center max-w-[640px] mx-auto w-full">
      <h1 className="text-center text-[26px] sm:text-[30px] font-[900] tracking-[-0.01em] leading-[1.15]">
        <span className="block text-white">{titleTop}</span>
        <span className="block text-white/45">{titleBottom}</span>
      </h1>

      <div className="mt-8 lg:mt-10">{optionsSlot}</div>
    </div>

    <div className="shrink-0 flex flex-col items-center gap-3 pt-4">
      <button
        onClick={onContinue}
        disabled={!canContinue}
        className={clsx(
          'h-10 min-w-[130px] px-6 rounded-full text-[13.5px] font-bold',
          'transition-[background-color,color,transform] duration-200 ease-out',
          canContinue
            ? 'bg-[#e4f222] text-black hover:brightness-105 active:scale-[0.96]'
            : 'bg-white/8 text-white/40 cursor-not-allowed',
        )}
        style={{ transitionProperty: 'background-color, color, transform' }}
      >
        {canContinue ? continueLabel : 'Choose an option'}
      </button>
      {helper && (
        <p className="text-[12px] text-white/40 text-center">{helper}</p>
      )}
    </div>
  </div>
);

export default QuestionPanel;
