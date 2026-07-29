import { ReactNode } from 'react';
import clsx from 'clsx';

/*
  Fades and grows children into place on first paint.

  Same visual signature as the tool-linking reveal in onboarding: 440ms
  cubic-bezier(0.23, 1, 0.32, 1) coordinating opacity, translate, and
  grid-template-rows height so the container never jumps.

  Uses CSS @starting-style — the animation fires when the element first
  mounts, not on every re-render. Wrap at the callsite (not inside the
  component) so channel switches don't refade every message.
*/

interface RevealProps {
  children: ReactNode;
  className?: string;
}

const Reveal = ({ children, className }: RevealProps) => (
  <div className={clsx('lv-mount', className)}>
    <div className="lv-mount-track">{children}</div>
  </div>
);

export default Reveal;
