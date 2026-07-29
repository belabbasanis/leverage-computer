/*
  Selectable pill used for the "which features?" multi-select step.

  Same behaviour as OptionCard but a compact chip form. Icons render inline
  with the label, so the icon stroke should match label weight (better-ui:
  match icon stroke to text weight — labels are ~13.5px semibold, so 1.6-2px
  strokes read right).
*/

'use client';

import clsx from 'clsx';
import { ReactNode } from 'react';

import Check from '@/components/icons/Check';

interface Props {
  icon: ReactNode;
  label: string;
  selected: boolean;
  onSelect: () => void;
}

const OptionPill = ({ icon, label, selected, onSelect }: Props) => (
  <button
    type="button"
    role="checkbox"
    aria-checked={selected}
    onClick={onSelect}
    className={clsx(
      'inline-flex items-center gap-2 h-9 pl-3 pr-4 rounded-full border text-[13px] font-semibold whitespace-nowrap',
      'transition-[background-color,border-color,color,transform] duration-200 ease-out',
      'active:scale-[0.96]',
      selected
        ? 'bg-[#e4f222] text-black border-[#e4f222]'
        : 'bg-white/[0.02] text-white/85 border-white/10 hover:border-white/25 hover:bg-white/[0.04]',
    )}
    style={{
      transitionProperty: 'background-color, border-color, color, transform',
    }}
  >
    <span aria-hidden className="inline-flex items-center justify-center">
      {selected ? <Check size={13} strokeWidth={2.6} /> : icon}
    </span>
    {label}
  </button>
);

export default OptionPill;
