interface Props {
  size?: number;
  color?: string;
  strokeWidth?: number;
  direction?: 'left' | 'right' | 'up' | 'down';
}

const rotation: Record<NonNullable<Props['direction']>, number> = {
  left: 180,
  right: 0,
  up: -90,
  down: 90,
};

const Chevron = ({
  size = 16,
  color = 'currentColor',
  strokeWidth = 1.8,
  direction = 'right',
}: Props) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    style={{ transform: `rotate(${rotation[direction]}deg)` }}
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M6 3.5 10.5 8 6 12.5"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default Chevron;
