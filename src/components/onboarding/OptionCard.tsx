/*
  Selectable option card used across single- and multi-select question steps.

  Layout matches the Higgsfield reference:
   - Icon top-left (line/outline, muted)
   - Selection indicator top-right (hollow ring → yellow tile with black check
     when selected)
   - Title + description in the lower left
   - Whole card is one hit-target

  better-ui:
   - Concentric radius: outer card `rounded-xl` (12px), inner check tile
     `rounded-md` (6px) since padding is ~6px
   - Icons use currentColor and pick up state via CSS
   - `active:scale-[0.98]` for press feedback (large card → smaller scale)
*/

'use client';

import clsx from 'clsx';
import { ReactNode } from 'react';

import Check from '@/components/icons/Check';

interface Props {
  icon: ReactNode;
  title: string;
  description?: string;
  selected: boolean;
  onSelect: () => void;
  multi?: boolean;
}

const OptionCard = ({
  icon,
  title,
  description,
  selected,
  onSelect,
  multi = false,
}: Props) => (
  <button
    type="button"
    role={multi ? 'checkbox' : 'radio'}
    aria-checked={selected}
    onClick={onSelect}
    className={clsx(
      'group relative text-left rounded-xl border p-4 pr-11 min-h-[92px]',
      'transition-[background-color,border-color,transform] duration-200 ease-out',
      'active:scale-[0.98]',
      selected
        ? 'border-white/25 bg-white/[0.05]'
        : 'border-white/8 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.035]',
    )}
    style={{
      transitionProperty: 'background-color, border-color, transform',
    }}
  >
    <span
      aria-hidden
      className={clsx(
        'inline-flex items-center justify-center h-8 w-8 rounded-lg mb-2',
        'transition-colors duration-200',
        selected
          ? 'text-white bg-white/8'
          : 'text-white/55 bg-white/[0.035] group-hover:text-white/80',
      )}
    >
      {icon}
    </span>

    <div className="text-[14.5px] font-bold text-white leading-tight">
      {title}
    </div>
    {description && (
      <div className="mt-1 text-[12.5px] leading-snug text-white/50">
        {description}
      </div>
    )}

    {/* selection indicator — rounded square in both single- and multi-select
       modes, matching the reference. Role differs (radio vs checkbox) but the
       visual shape is identical so the flow feels consistent. */}
    <span
      aria-hidden
      className={clsx(
        'absolute top-3.5 right-3.5 inline-flex items-center justify-center w-[18px] h-[18px] rounded-md',
        'transition-[background-color,border-color] duration-200',
        selected
          ? 'bg-[#e4f222] text-black border border-[#e4f222]'
          : 'border border-white/22',
      )}
    >
      {selected && <Check size={12} strokeWidth={2.6} />}
    </span>
  </button>
);

export default OptionCard;
