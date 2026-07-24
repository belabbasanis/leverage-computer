/* Simplified tool marks — prototype approximations of brand logos. */

export const GmailLogo = ({ size = 18 }: { size?: number }) => (
  <span
    className="inline-flex items-center justify-center rounded-[5px] bg-white shrink-0"
    style={{ width: size, height: size }}
  >
    <svg width={size * 0.72} height={size * 0.72} viewBox="0 0 24 24">
      <path d="M3 7.2V18h3.4v-7.1L12 15l5.6-4.1V18H21V7.2L12 13.6 3 7.2z" fill="#EA4335" />
      <path d="M3 6l9 6.5L21 6v1.2L12 13.6 3 7.2V6z" fill="#C5221F" />
    </svg>
  </span>
);

export const LinearLogo = ({ size = 18 }: { size?: number }) => (
  <span
    className="inline-flex items-center justify-center rounded-[5px] shrink-0"
    style={{ width: size, height: size, background: '#5E6AD2' }}
  >
    <svg width={size * 0.66} height={size * 0.66} viewBox="0 0 24 24">
      <g stroke="#fff" strokeWidth="2.6" strokeLinecap="round">
        <line x1="4" y1="20" x2="7" y2="17" />
        <line x1="4" y1="13" x2="13" y2="4" />
        <line x1="8" y1="20" x2="20" y2="8" />
      </g>
    </svg>
  </span>
);

export const NotionLogo = ({ size = 18 }: { size?: number }) => (
  <span
    className="inline-flex items-center justify-center rounded-[5px] bg-white border border-[#00000022] shrink-0"
    style={{ width: size, height: size }}
  >
    <span
      className="font-serif font-bold text-black leading-none"
      style={{ fontSize: size * 0.66 }}
    >
      N
    </span>
  </span>
);

export const CursorLogo = ({ size = 18 }: { size?: number }) => (
  <span
    className="inline-flex items-center justify-center rounded-[5px] bg-[#111214] border border-[#33363b] shrink-0"
    style={{ width: size, height: size }}
  >
    <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24">
      <path d="M12 2 21 7v10l-9 5-9-5V7l9-5z" fill="#2a2d33" />
      <path d="M12 2v10l9 5V7l-9-5z" fill="#e5e5e6" />
      <path d="M12 12 3 7v10l9-5z" fill="#8a8f98" />
    </svg>
  </span>
);

export const ToolRow = ({ size = 18 }: { size?: number }) => (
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
