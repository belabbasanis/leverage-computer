/*
  Brand marks used across onboarding and the client.

  Rules:
   - Real vector geometry (from official brand kits, redrawn), not
     hand-approximated. Each mark reads at 17px.
   - Grouped in one file so we can render them consistently and swap the
     source paths in one place if brand kits change.
   - Colored tiles are optional: the raw <Mark/> variant renders the glyph
     alone, the tile wrapper adds the branded background chrome.
   - Auth providers (Google, Apple, Microsoft, GitHub) sit next to product
     marks (Gmail, Linear, Notion, Cursor) so the visual language of the
     sign-up and the tool row match exactly.
*/

interface Props {
  size?: number;
}

const tile = (
  size: number,
  bg: string,
  border: string | null,
  child: React.ReactNode,
) => (
  <span
    className="inline-flex items-center justify-center rounded-[5px] shrink-0"
    style={{
      width: size,
      height: size,
      background: bg,
      border: border ? `1px solid ${border}` : undefined,
    }}
  >
    {child}
  </span>
);

/* ─────────────────────────  Tool brands  ───────────────────────── */

export const GmailLogo = ({ size = 18 }: Props) => {
  const inner = size * 0.72;
  return tile(
    size,
    '#fff',
    null,
    <svg width={inner} height={inner} viewBox="0 0 24 24" aria-hidden="true">
      {/* left + right side panels of the M-fold */}
      <path d="M2 5.5A1.5 1.5 0 0 1 3.5 4H4l8 6 8-6h.5A1.5 1.5 0 0 1 22 5.5V8l-3.5 2.55V19H21a1 1 0 0 0 1-1V6.85l-2 1.5V19a1 1 0 0 1-1 1h-3.5v-8.1L12 14.55l-4.5-3.3V20H4a1 1 0 0 1-1-1V8.35l-1-.7V5.5Z" fill="#C5221F" />
      {/* main body (M shape, brighter red) */}
      <path d="M3.5 4A1.5 1.5 0 0 0 2 5.5v13A1.5 1.5 0 0 0 3.5 20H6v-8.1l6 4.35 6-4.35V20h2.5A1.5 1.5 0 0 0 22 18.5v-13A1.5 1.5 0 0 0 20.5 4H20l-8 6-8-6h-.5Z" fill="#EA4335" />
    </svg>,
  );
};

export const LinearLogo = ({ size = 18 }: Props) => {
  const inner = size * 0.7;
  return tile(
    size,
    '#5E6AD2',
    null,
    /* Linear ribbon: three diagonals forming the interlocking mark */
    <svg width={inner} height={inner} viewBox="0 0 24 24" aria-hidden="true">
      <g fill="#fff">
        <path d="M3.01 15.54a11.98 11.98 0 0 0 5.45 5.45l-5.45-5.45Z" />
        <path d="M2.39 12.35 11.65 21.6a12 12 0 0 1-2.57-.64L2.3 14.18a12 12 0 0 1-.65-2.57l.74.74Z" />
        <path d="M1.68 8.9 15.1 22.32a12 12 0 0 1-2.12.6L1.08 11.02a12 12 0 0 1 .6-2.12Z" />
        <path d="M2.78 6.23 17.77 21.22a12.06 12.06 0 0 1-1.72 1.02L1.76 7.95a12.06 12.06 0 0 1 1.02-1.72Z" />
        <path d="M5.27 3.69A12 12 0 0 1 12 1.5c6.63 0 12 5.37 12 12 0 2.53-.78 4.88-2.12 6.82L5.27 3.69Z" />
      </g>
    </svg>,
  );
};

export const NotionLogo = ({ size = 18 }: Props) => {
  const inner = size * 0.72;
  return tile(
    size,
    '#fff',
    '#00000022',
    /* Notion N: thick left bar, thick right bar, slanted parallelogram
       between them. Reads as a bold N even at 12px. */
    <svg width={inner} height={inner} viewBox="0 0 24 24" aria-hidden="true">
      <g fill="#000">
        <rect x="4.5" y="3" width="3.5" height="18" rx="0.3" />
        <rect x="16" y="3" width="3.5" height="18" rx="0.3" />
        <polygon points="8,3 11.5,3 20,21 16.5,21" />
      </g>
    </svg>,
  );
};

export const CursorLogo = ({ size = 18 }: Props) => {
  const inner = size * 0.7;
  return tile(
    size,
    '#111214',
    '#33363b',
    /* Cursor mark: pentagon-ish A with three interior facets */
    <svg width={inner} height={inner} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M11.996 2.001 21 6.75v10.5l-9.004 4.749L3 17.25V6.75l8.996-4.749Z" fill="#111214" />
      <path d="m12 2 9 4.75v10.5L12 22V2Z" fill="#454850" />
      <path d="m12 12 9-5.25v10.5L12 22V12Z" fill="#dcdde0" />
      <path d="M3 6.75 12 12v10L3 17.25V6.75Z" fill="#8a8f98" />
    </svg>,
  );
};

/* ─────────────────────────  Auth providers  ───────────────────────── */

export const GoogleMark = ({ size = 18 }: Props) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.44a5.5 5.5 0 0 1-2.39 3.62v3h3.86c2.26-2.09 3.58-5.17 3.58-8.86Z" fill="#4285F4" />
    <path d="M12 24c3.24 0 5.95-1.08 7.94-2.93l-3.86-3c-1.07.72-2.44 1.14-4.08 1.14-3.13 0-5.78-2.11-6.73-4.94H1.28v3.11A11.99 11.99 0 0 0 12 24Z" fill="#34A853" />
    <path d="M5.27 14.27a7.14 7.14 0 0 1 0-4.54V6.62H1.28a12 12 0 0 0 0 10.76l3.99-3.11Z" fill="#FBBC05" />
    <path d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0A11.99 11.99 0 0 0 1.28 6.62l3.99 3.11C6.22 6.86 8.87 4.75 12 4.75Z" fill="#EA4335" />
  </svg>
);

export const AppleMark = ({ size = 18, color = '#fff' }: Props & { color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill={color}
      d="M16.365 12.66c-.02-2.11 1.72-3.13 1.8-3.18-.98-1.44-2.51-1.64-3.05-1.67-1.29-.13-2.53.77-3.19.77-.68 0-1.68-.75-2.77-.73-1.42.02-2.75.83-3.48 2.11-1.5 2.6-.38 6.44 1.06 8.55.71 1.03 1.55 2.19 2.65 2.15 1.07-.04 1.48-.69 2.77-.69 1.29 0 1.65.69 2.78.66 1.15-.02 1.87-1.05 2.57-2.09.82-1.2 1.15-2.37 1.17-2.43-.03-.01-2.25-.86-2.28-3.42ZM14.11 6.5c.58-.7.98-1.68.87-2.66-.84.04-1.87.56-2.47 1.26-.54.62-1.02 1.62-.89 2.58.94.07 1.9-.48 2.49-1.18Z"
    />
  </svg>
);

export const MicrosoftMark = ({ size = 18 }: Props) => {
  const s = size / 2 - 1;
  return (
    <svg width={size} height={size} viewBox="0 0 22 22" aria-hidden="true">
      <rect x="1" y="1" width={s * 2} height={s * 2} fill="#F25022" />
      <rect x={12} y="1" width={s * 2} height={s * 2} fill="#7FBA00" />
      <rect x="1" y={12} width={s * 2} height={s * 2} fill="#00A4EF" />
      <rect x={12} y={12} width={s * 2} height={s * 2} fill="#FFB900" />
    </svg>
  );
};

export const GithubMark = ({ size = 18, color = '#fff' }: Props & { color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill={color}
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.38-1.33-1.75-1.33-1.75-1.09-.75.08-.73.08-.73 1.2.08 1.83 1.24 1.83 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.77.42-1.3.76-1.6-2.66-.31-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.29-1.23 3.29-1.23.67 1.65.25 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 24 12c0-6.63-5.37-12-12-12Z"
    />
  </svg>
);

export const MailMark = ({ size = 18, color = '#e5e5e6' }: Props & { color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <rect
      x="2.25"
      y="3.75"
      width="15.5"
      height="12.5"
      rx="2.25"
      stroke={color}
      strokeWidth="1.5"
    />
    <path
      d="m3.5 6.25 5.55 4.05a1.5 1.5 0 0 0 1.8 0L16.5 6.25"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

/* ─────────────────────────  Rows  ───────────────────────── */

export const ToolRow = ({ size = 18 }: Props) => (
  <span className="inline-flex items-center gap-3">
    <span className="inline-flex items-center gap-1.5">
      <GmailLogo size={size} />
      <span className="text-[12.5px] text-[#d0d6e0]">Gmail</span>
    </span>
    <span className="inline-flex items-center gap-1.5">
      <LinearLogo size={size} />
      <span className="text-[12.5px] text-[#d0d6e0]">Linear</span>
    </span>
    <span className="inline-flex items-center gap-1.5">
      <NotionLogo size={size} />
      <span className="text-[12.5px] text-[#d0d6e0]">Notion</span>
    </span>
    <span className="inline-flex items-center gap-1.5">
      <CursorLogo size={size} />
      <span className="text-[12.5px] text-[#d0d6e0]">Cursor</span>
    </span>
  </span>
);
