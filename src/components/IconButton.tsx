import { ReactNode } from 'react';
import clsx from 'clsx';

export interface IconButtonProps {
  disabled?: boolean;
  icon: ReactNode;
  /** Accessible name for the icon-only control. Also used as the tooltip. */
  label: string;
  onClick?: () => void;
  className?: string;
}

const IconButton = ({
  disabled = false,
  icon,
  label,
  onClick,
  className,
}: IconButtonProps) => {
  return (
    <button
      onClick={onClick}
      title={label}
      aria-label={label}
      className={clsx(
        'group p-[3px] m-[1px] rounded cursor-pointer inline-flex items-center justify-center hover:bg-[#f8f8f840] disabled:bg-transparent [&_path]:disabled:fill-[#8a8b8d]',
        className
      )}
      disabled={disabled}
    >
      <span aria-hidden="true" className="inline-flex">
        {icon}
      </span>
    </button>
  );
};

export default IconButton;
