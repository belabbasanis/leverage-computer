/*
  Leverage brand mark. Single source of truth for the leaf glyph.
  Uses currentColor so callsites drive it via CSS.
*/

interface Props {
  size?: number;
  className?: string;
}

const LeverageLogo = ({ size = 16, className }: Props) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 12 12"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M2 10 L2 7 Q2 2 7 2 L10 2 L10 5 Q10 10 5 10 Z"
      fill="currentColor"
    />
  </svg>
);

export default LeverageLogo;
