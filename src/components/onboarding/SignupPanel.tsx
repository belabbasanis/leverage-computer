/*
  The right-side content for the sign-up step.

  Mirrors the reference: brand mark → welcome heading → yellow "get started"
  CTA → three social-auth buttons → OR divider → email → footer.

  Copy tuned for Leverage: what we're offering is a company computer, not
  free credits. The primary yellow CTA leads with the invite-a-teammate
  angle instead of "get a discount" because that's what Leverage actually
  rewards.
*/

'use client';

import LeverageLogo from '@/components/icons/LeverageLogo';
import {
  AppleMark,
  GithubMark,
  GoogleMark,
  MailMark,
} from '@/components/leverage/BrandIcons';

interface Props {
  onContinue: () => void;
}

const SignupPanel = ({ onContinue }: Props) => (
  <div className="flex-1 min-h-0 flex flex-col items-center justify-center max-w-[420px] mx-auto w-full">
    <div className="h-11 w-11 rounded-xl bg-[#e4f222] flex items-center justify-center text-black">
      <LeverageLogo size={22} />
    </div>
    <h1 className="mt-5 text-[26px] font-[900] tracking-tight text-white text-center leading-tight">
      Welcome to Leverage
    </h1>
    <p className="mt-2 text-[13.5px] text-white/55 text-center">
      Give your company its own computer. Free to try.
    </p>

    <button
      onClick={onContinue}
      className="mt-6 w-full h-11 rounded-lg font-bold text-[13.5px] flex items-center justify-center gap-2 active:scale-[0.98]"
      style={{
        transitionProperty: 'transform, background-color, border-color',
        transitionDuration: '160ms',
        background: 'rgba(228,242,34,0.14)',
        border: '1px solid rgba(228,242,34,0.35)',
        color: '#e4f222',
      }}
    >
      <GiftIcon />
      Invite a teammate, both get 3 months
    </button>

    <div className="mt-3 w-full flex flex-col gap-2">
      <AuthButton icon={<GoogleMark size={17} />} label="Continue with Google" onClick={onContinue} />
      <AuthButton icon={<AppleMark size={17} />} label="Continue with Apple" onClick={onContinue} />
      <AuthButton icon={<GithubMark size={17} />} label="Continue with GitHub" onClick={onContinue} />
    </div>

    <div className="mt-4 w-full flex items-center gap-3 text-white/30 text-[11px] font-medium tracking-wider">
      <span className="flex-1 h-px bg-white/10" />
      OR
      <span className="flex-1 h-px bg-white/10" />
    </div>

    <AuthButton
      icon={<MailMark size={17} />}
      label="Continue with Email"
      onClick={onContinue}
      className="mt-4 w-full"
    />

    <div className="mt-6 flex items-center gap-1.5 text-[11.5px] text-white/45">
      <CloudIcon />
      SSO available on{' '}
      <a href="#" className="underline underline-offset-2 hover:text-white/80">
        Scale and Enterprise plans
      </a>
    </div>

    <p className="mt-4 text-[11px] leading-relaxed text-white/35 text-center max-w-[340px]">
      By continuing, you acknowledge the{' '}
      <a href="#" className="underline underline-offset-2 hover:text-white/70">
        Privacy Policy
      </a>{' '}
      and agree to the{' '}
      <a href="#" className="underline underline-offset-2 hover:text-white/70">
        Terms of Use
      </a>.
    </p>
  </div>
);

const AuthButton = ({
  icon,
  label,
  onClick,
  className = '',
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  className?: string;
}) => (
  <button
    onClick={onClick}
    className={`w-full h-11 rounded-lg border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/20 flex items-center justify-center gap-2.5 text-[13.5px] font-semibold text-white active:scale-[0.98] ${className}`}
    style={{
      transitionProperty: 'transform, background-color, border-color',
      transitionDuration: '160ms',
    }}
  >
    <span className="inline-flex">{icon}</span>
    {label}
  </button>
);

const GiftIcon = () => (
  <svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden>
    <path
      d="M3.5 8.5h13v8a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1zM2.5 6h15v2.5h-15zM10 6v11.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10 6c-1.5-3.5-5-2-4 1M10 6c1.5-3.5 5-2 4 1"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CloudIcon = () => (
  <svg width="13" height="13" viewBox="0 0 20 20" fill="none" aria-hidden>
    <path
      d="M6 15h9a3.5 3.5 0 1 0-.4-6.98A5 5 0 1 0 5.5 10a3.5 3.5 0 0 0 .5 5z"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  </svg>
);

export default SignupPanel;
