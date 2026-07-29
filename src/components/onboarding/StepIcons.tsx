/*
  Outline icons used inside onboarding option cards and pills.

  Everything is a single-stroke SVG on a 24×24 grid, drawn with
  `stroke="currentColor"`. This keeps them consistent with the reference
  design (thin, monochrome, state via CSS color) and matches better-ui's
  "match icon stroke to text weight" — 1.6-1.8px reads right beside
  semibold labels.
*/

interface IconProps {
  size?: number;
  strokeWidth?: number;
}

const base = (
  size: number,
  strokeWidth: number,
  child: React.ReactNode,
) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {child}
  </svg>
);

/* ─────────────────────  Use-case ───────────────────── */

export const PersonalIcon = ({ size = 18, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6" />
      <path d="M18 4l.6 1.4L20 6l-1.4.6L18 8l-.6-1.4L16 6l1.4-.6z" />
    </>,
  );

export const TeamIcon = ({ size = 18, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <circle cx="9" cy="9" r="3" />
      <circle cx="16.5" cy="10" r="2.4" />
      <path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
      <path d="M14 15c2.7 0 5 1.8 5 4" />
    </>,
  );

/* ─────────────────────  Goals ───────────────────── */

export const AutomateIcon = ({ size = 18, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <path d="M17 13.5v3M15.5 15h3M14.5 20.5h5" />
    </>,
  );

export const DraftIcon = ({ size = 18, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <path d="M6 3.5h9l4 4V20a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5V4a.5.5 0 0 1 .5-.5z" />
      <path d="M14.5 3.5V8h4.5" />
      <path d="M8 12.5h6M8 15.5h8M8 18h5" />
    </>,
  );

export const ResearchIcon = ({ size = 18, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15 15 5 5" />
      <path d="M8 10.5h5M10.5 8v5" />
    </>,
  );

export const BackgroundAgentIcon = ({ size = 18, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <rect x="4" y="6" width="16" height="12" rx="2.5" />
      <circle cx="9" cy="12" r="1.4" />
      <circle cx="15" cy="12" r="1.4" />
      <path d="M12 3.5v2.5M8 18v2M16 18v2" />
    </>,
  );

export const ExploreIcon = ({ size = 18, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6 6l2.1 2.1M15.9 15.9 18 18M6 18l2.1-2.1M15.9 8.1 18 6" />
      <circle cx="12" cy="12" r="3" />
    </>,
  );

export const MigrateIcon = ({ size = 18, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <path d="M3.5 8.5H17M17 8.5l-3-3M17 8.5l-3 3" />
      <path d="M20.5 15.5H7M7 15.5l3 3M7 15.5l3-3" />
    </>,
  );

/* ─────────────────────  Experience (bars ascending) ───────────────────── */

const bars = (activeCount: number, strokeWidth: number) => (
  <g stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round">
    {[
      { x: 5, h: 3, i: 1 },
      { x: 10, h: 7, i: 2 },
      { x: 15, h: 11, i: 3 },
      { x: 20, h: 15, i: 4 },
    ].map((b) => (
      <line
        key={b.x}
        x1={b.x}
        y1={20}
        x2={b.x}
        y2={20 - b.h}
        opacity={b.i <= activeCount ? 1 : 0.28}
      />
    ))}
  </g>
);

export const Level1Icon = ({ size = 18, strokeWidth = 2 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    {bars(1, strokeWidth)}
  </svg>
);
export const Level2Icon = ({ size = 18, strokeWidth = 2 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    {bars(2, strokeWidth)}
  </svg>
);
export const Level3Icon = ({ size = 18, strokeWidth = 2 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    {bars(3, strokeWidth)}
  </svg>
);
export const Level4Icon = ({ size = 18, strokeWidth = 2 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    {bars(4, strokeWidth)}
  </svg>
);

/* ─────────────────────  Tool icons (small mono chips) ─────────────────────
   For the tool multi-select, use the real BrandIcons where possible, but for
   simpler pill chips we render tiny outline glyphs. */

export const MailIcon = ({ size = 18, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4.5 7 7.5 5.5L19.5 7" />
    </>,
  );

export const KanbanIcon = ({ size = 18, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
      <path d="M8 3.5v10M14 3.5v14" />
    </>,
  );

export const DocIcon = ({ size = 18, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <path d="M6 3.5h8.5L19 8v12.5H6z" />
      <path d="M9 10.5h7M9 13.5h7M9 16.5h5" />
    </>,
  );

export const TerminalIcon = ({ size = 18, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <path d="m7 10 3 2.5-3 2.5M13 15h4" />
    </>,
  );

export const SlackIcon = ({ size = 18, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <rect x="4" y="10" width="6" height="3" rx="1.5" />
      <rect x="14" y="11" width="6" height="3" rx="1.5" />
      <rect x="10" y="4" width="3" height="6" rx="1.5" />
      <rect x="11" y="14" width="3" height="6" rx="1.5" />
    </>,
  );

/* ─────────────────────  Capabilities (feature pills) ───────────────────── */

export const MicIcon = ({ size = 16, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <rect x="9" y="3.5" width="6" height="10" rx="3" />
      <path d="M5.5 11.5A6.5 6.5 0 0 0 12 18a6.5 6.5 0 0 0 6.5-6.5M12 18v3" />
    </>,
  );

export const SparklesIcon = ({ size = 16, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <path d="m12 4 1.4 4L17 9.5l-3.6 1.4L12 15l-1.4-4.1L7 9.5 10.6 8z" />
      <path d="M18.5 15.5l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8z" />
    </>,
  );

export const RobotIcon = ({ size = 16, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <rect x="4" y="7.5" width="16" height="12" rx="2.5" />
      <circle cx="9" cy="13" r="1.2" />
      <circle cx="15" cy="13" r="1.2" />
      <path d="M12 3.5v4M8 19.5v1.5M16 19.5v1.5" />
    </>,
  );

export const VideoIcon = ({ size = 16, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <rect x="3" y="6" width="14" height="12" rx="2" />
      <path d="m17 10 4-2.5v9L17 14" />
    </>,
  );

export const InboxIcon = ({ size = 16, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <path d="M3.5 14.5V5.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v9M3.5 14.5h5l1.5 2h4l1.5-2h5M3.5 14.5v3a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-3" />
    </>,
  );

export const CalendarIcon = ({ size = 16, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3.5v3M16 3.5v3" />
    </>,
  );

export const CodeIcon = ({ size = 16, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <path d="M9 8 5 12l4 4M15 8l4 4-4 4" />
    </>,
  );

export const FolderIcon = ({ size = 16, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <path d="M3.5 6.5v11a1.5 1.5 0 0 0 1.5 1.5h14a1.5 1.5 0 0 0 1.5-1.5V8.5a1 1 0 0 0-1-1h-8L9.5 5.5H5A1.5 1.5 0 0 0 3.5 7z" />
    </>,
  );

export const CogIcon = ({ size = 16, strokeWidth = 1.7 }: IconProps) =>
  base(
    size,
    strokeWidth,
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5v3M12 18.5v3M4.5 12h-2M21.5 12h-2M6.4 6.4 4.5 4.5M19.5 19.5 17.6 17.6M6.4 17.6 4.5 19.5M19.5 4.5 17.6 6.4" />
    </>,
  );
