'use client';
import { useEffect, useRef, useState } from 'react';

import { CLI_SCRIPT, CliLine } from '@/lib/mock';

/*
  The workspace CLI — same substrate, different surface.
  Email arrives via the connected Gmail, you answer it here, and
  `leverage work` hands the follow-up to the agent. The result lands
  in the workspace as a channel — chat, terminal, and filesystem are
  one addressable thing.
*/

interface CliDrawerProps {
  onClose: () => void;
  onComplete: () => void;
}

const CliDrawer = ({ onClose, onComplete }: CliDrawerProps) => {
  const [lines, setLines] = useState<CliLine[]>([]);
  const [typing, setTyping] = useState('');
  const [done, setDone] = useState(false);
  const [started, setStarted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const playNext = () => {
      if (cancelled) return;
      if (i >= CLI_SCRIPT.length) {
        setDone(true);
        if (!completedRef.current) {
          completedRef.current = true;
          timers.push(setTimeout(onComplete, 800));
        }
        return;
      }
      const line = CLI_SCRIPT[i];
      i += 1;

      if (line.type === 'cmd') {
        /* type the command char by char */
        let c = 0;
        const typeChar = () => {
          if (cancelled) return;
          c += 1;
          setTyping(line.text.slice(0, c));
          if (c < line.text.length) {
            timers.push(setTimeout(typeChar, 22));
          } else {
            timers.push(
              setTimeout(() => {
                setLines((l) => [...l, line]);
                setTyping('');
                timers.push(setTimeout(playNext, 260));
              }, 240)
            );
          }
        };
        timers.push(setTimeout(typeChar, 350));
      } else {
        setLines((l) => [...l, line]);
        timers.push(setTimeout(playNext, line.type === 'gap' ? 160 : 190));
      }
    };

    playNext();
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [onComplete, started]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 999999 });
  }, [lines, typing]);

  return (
    <div className="absolute bottom-0 left-0 right-0 h-[58%] z-20 flex flex-col bg-[#0b0c0e] border-t border-[#33363b]">
      <div className="h-9 px-4 flex items-center gap-2 border-b border-[#23252a] shrink-0">
        <span className="w-2.5 h-2.5 rounded-full bg-[#eb5757]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#e4f222]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#27a644]" />
        <span className="ml-2 font-mono text-[12px] text-[#8a8b8d]">
          anis@boring-vm — leverage cli
        </span>
        <span className="ml-3 font-mono text-[11px] text-[#3daa7c]">
          ● gmail connected
        </span>
        <button
          onClick={onClose}
          className="ml-auto text-[12px] text-[#8a8b8d] hover:text-white"
        >
          close
        </button>
      </div>

      <div
        ref={scrollRef}
        onClick={() => !started && setStarted(true)}
        className={`flex-1 overflow-y-auto p-4 font-mono text-[13px] leading-[1.7] ${
          !started ? 'cursor-pointer' : ''
        }`}
      >
        {!started && (
          <div className="h-full flex flex-col items-center justify-center gap-3">
            <div className="text-[#e5e5e6]">
              <span className="text-[#62666d]">$ </span>
              <span className="inline-block w-[7px] h-[14px] bg-[#e5e5e6] align-middle ml-[1px] animate-pulse" />
            </div>
            <div className="text-[12px] text-[#62666d] font-lato">
              Click to check your inbox
            </div>
          </div>
        )}
        {lines.map((l, idx) =>
          l.type === 'gap' ? (
            <div key={idx} className="h-3" />
          ) : l.type === 'cmd' ? (
            <div key={idx} className="text-[#e5e5e6]">
              <span className="text-[#62666d]">$ </span>
              {l.text}
            </div>
          ) : (
            <div
              key={idx}
              className={
                l.text.startsWith('✓')
                  ? 'text-[#27a644]'
                  : l.text.startsWith('●')
                  ? 'text-[#e4f222]'
                  : 'text-[#9fa3a8]'
              }
            >
              {l.text}
            </div>
          )
        )}
        {typing !== '' && (
          <div className="text-[#e5e5e6]">
            <span className="text-[#62666d]">$ </span>
            {typing}
            <span className="inline-block w-[7px] h-[14px] bg-[#e5e5e6] align-middle ml-[1px] animate-pulse" />
          </div>
        )}
        {done && (
          <div className="mt-3 text-[#62666d]">
            — the agent is drafting on boring-vm · watch{' '}
            <span className="text-[#4ec9b0]">#client-meridian</span> fill in
            behind this terminal
          </div>
        )}
      </div>
    </div>
  );
};

export default CliDrawer;
