interface Props {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

const Check = ({ size = 14, color = 'currentColor', strokeWidth = 2.4 }: Props) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M3.5 8.4 6.6 11.5 12.5 4.7"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default Check;
