'use client';
import { useContext } from 'react';

import { AppContext } from '@/lib/app-context';
import Close from '../icons/Close';
import Reveal from './Reveal';

/*
  The machine panel — boring-vm.
  The persistent, visible body of the workspace: real files, real
  processes. Co-presence with the agent never breaks (A Way Out rule).
*/

const MachinePanel = () => {
  const { tree, processes, activity, uptime, showMachine, setShowMachine } =
    useContext(AppContext);

  if (!showMachine) return null;

  return (
    <div className="hidden lg:flex w-[280px] shrink-0 flex-col border-l border-[#797c814d] bg-[#141517]">
      {/* header */}
      <div className="h-[49px] px-4 flex items-center gap-2 border-b border-[#797c814d]">
        <span className="w-2 h-2 rounded-full bg-[#3daa7c] animate-pulse" />
        <span className="text-[14px] font-bold text-white font-mono">
          boring-vm
        </span>
        <span className="text-[11px] text-[#b0b4bc] font-mono tabular-nums">
          up {uptime}
        </span>
        <button
          onClick={() => setShowMachine(false)}
          aria-label="Close machine panel"
          title="Close machine panel"
          className="ml-auto opacity-60 hover:opacity-100"
        >
          <Close color="var(--secondary)" size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-5">
        <p className="text-[11.5px] leading-relaxed text-[#b0b4bc]">
          Your company&apos;s computer. Everything here is a real file your
          team and agents share — nothing lives only in chat.
        </p>

        {/* filesystem */}
        <div>
          <div className="text-[10px] uppercase tracking-[0.1em] text-[#b0b4bc] mb-2">
            Filesystem
          </div>
          <div className="flex flex-col gap-1.5 font-mono text-[12px]">
            {tree.map((f) => (
              <Reveal key={f.name}>
                <div
                  className={`flex items-center gap-2 ${
                    f.active
                      ? 'text-[#e4f222]'
                      : f.locked
                      ? 'text-[#8a9099]'
                      : 'text-[#b9bbbe]'
                  }`}
                >
                  <span className="text-[#b0b4bc]">
                    {f.kind === 'dir' ? '▸' : '·'}
                  </span>
                  <span className="truncate">{f.name}</span>
                  {f.locked && <span className="text-[10px]">🔒</span>}
                  {f.active && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#e4f222] animate-pulse" />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* processes */}
        <div>
          <div className="text-[10px] uppercase tracking-[0.1em] text-[#b0b4bc] mb-2">
            Processes
          </div>
          <div className="flex flex-col gap-2 font-mono text-[12px]">
            {processes.map((p) => (
              <Reveal key={p.name}>
                <div className="flex items-center gap-2">
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      p.done ? 'bg-[#4b4d52]' : 'bg-[#3daa7c] animate-pulse'
                    }`}
                  />
                  <span
                    className={`truncate ${
                      p.done ? 'text-[#8a9099]' : 'text-[#d0d2d3]'
                    }`}
                  >
                    {p.name}
                  </span>
                  <span className="ml-auto text-[10px] text-[#b0b4bc] shrink-0">
                    {p.done ? 'done' : p.meta}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* live activity */}
        {activity && (
          <div className="mt-auto rounded-md bg-[#1f2124] border border-[#797c814d] px-3 py-2 font-mono text-[11px] leading-relaxed text-[#b9bbbe]">
            <span className="text-[#4ec9b0]">›</span> {activity}
          </div>
        )}
      </div>
    </div>
  );
};

export default MachinePanel;
