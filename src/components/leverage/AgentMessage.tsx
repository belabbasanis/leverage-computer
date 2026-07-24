'use client';
import { ReactNode } from 'react';

/*
  Slack-style message row for the workspace agent.
  Rule: every agent message is grounded in the user's real imported
  context AND asks for something only the human can give.
*/

interface AgentMessageProps {
  actions?: string[];
  avatar?: ReactNode;
  badge?: string;
  badgeClass?: string;
  children: ReactNode;
  chosen?: string | null;
  name?: string;
  onAction?: (action: string) => void;
  time?: string;
}

const AgentMessage = ({
  actions,
  avatar,
  badge = 'workspace agent',
  badgeClass = 'text-[#4ec9b0] border-[#4ec9b04d]',
  children,
  chosen,
  name = 'Leverage',
  onAction,
  time = '9:41 AM',
}: AgentMessageProps) => {
  return (
    <div className="flex gap-2.5 px-5 py-2 hover:bg-[#22252a66]">
      {avatar ?? (
        <span className="mt-0.5 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#161718] border border-[#33363b] shrink-0">
          <svg width="16" height="16" viewBox="0 0 12 12">
            <path d="M2 10 L2 7 Q2 2 7 2 L10 2 L10 5 Q10 10 5 10 Z" fill="#fff" />
          </svg>
        </span>
      )}
      <div className="min-w-0">
        <div className="flex items-baseline gap-2">
          <span className="text-[15px] font-[900] text-white">{name}</span>
          <span className={`text-[10px] uppercase tracking-wide border rounded px-1 py-[1px] ${badgeClass}`}>
            {badge}
          </span>
          <span className="text-[11px] text-[#8a8b8d]">{time}</span>
        </div>
        <div className="text-[15px] leading-[1.46] text-channel-gray max-w-[640px]">
          {children}
        </div>
        {actions && !chosen && onAction && (
          <div className="flex flex-wrap gap-2 mt-2.5">
            {actions.map((a, i) => (
              <button
                key={a}
                onClick={() => onAction(a)}
                className={
                  i === 0
                    ? 'h-[30px] px-3 rounded-md bg-[#e4f222] text-black text-[13px] font-bold'
                    : 'h-[30px] px-3 rounded-md border border-[#797c814d] text-[13px] font-bold text-sidebar-gray hover:bg-hover-gray'
                }
              >
                {a}
              </button>
            ))}
          </div>
        )}
        {chosen && (
          <div className="mt-2 text-[12px] text-[#8a8b8d]">
            you chose{' '}
            <span className="text-white font-bold border border-[#797c814d] rounded px-1.5 py-[1px]">
              {chosen}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AgentMessage;
