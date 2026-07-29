'use client';
import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import clsx from 'clsx';

import { AppContext } from '@/lib/app-context';
import CaretDown from './icons/CaretDown';
import Compose from './icons/Compose';
import Files from './icons/Files';
import Hash from './icons/Hash';
import IconButton from './IconButton';
import Reveal from './leverage/Reveal';
import Signal from './icons/Signal';
import SidebarButton from './SidebarButton';
import Threads from './icons/Threads';
import UserAdd from './icons/UserAdd';
import { DM_CHANNEL } from '@/lib/mock';

const [minWidth, defaultWidth] = [215, 275];

type SidebarProps = {
  layoutWidth: number;
};

const LeverageGlyph = ({ size = 18 }: { size?: number }) => (
  <span
    className="inline-flex items-center justify-center rounded-md bg-[#161718] border border-[#33363b]"
    style={{ width: size + 6, height: size + 6 }}
  >
    <svg width={size - 6} height={size - 6} viewBox="0 0 12 12">
      <path d="M2 10 L2 7 Q2 2 7 2 L10 2 L10 5 Q10 10 5 10 Z" fill="#fff" />
    </svg>
  </span>
);

const Sidebar = ({ layoutWidth }: SidebarProps) => {
  const {
    loading,
    workspace,
    channel,
    setChannel,
    dmUnread,
    setDmUnread,
    orgChosen,
    importing,
    importPct,
  } = useContext(AppContext);

  const [width, setWidth] = useState<number>(() => {
    if (typeof window === 'undefined') return defaultWidth;
    const savedWidth =
      parseInt(window.localStorage.getItem('sidebarWidth') as string) ||
      defaultWidth;
    window.localStorage.setItem('sidebarWidth', String(savedWidth));
    return savedWidth;
  });
  const maxWidth = useMemo(() => layoutWidth - 374, [layoutWidth]);
  const isDragged = useRef(false);

  useEffect(() => {
    if (!layoutWidth) return;

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragged.current) return;
      document.body.style.userSelect = 'none';
      document.body.style.cursor = 'col-resize';
      setWidth((previousWidth) => {
        const newWidth = previousWidth + e.movementX / 1.3;
        if (newWidth < minWidth) return minWidth;
        if (newWidth > maxWidth) return maxWidth;
        return newWidth;
      });
    };

    const onMouseUp = () => {
      document.body.style.userSelect = 'auto';
      document.body.style.cursor = 'auto';
      isDragged.current = false;
    };

    window.removeEventListener('mousemove', onMouseMove);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [layoutWidth, maxWidth]);

  const openDm = () => {
    setChannel(DM_CHANNEL);
    setDmUnread(0);
  };

  return (
    <div
      id="sidebar"
      style={{ width: `${width}px` }}
      className={clsx(
        'hidden relative px-2 sm:flex flex-col flex-shrink-0 gap-3 min-w-0 min-h-0 max-h-[calc(100svh-44px)] bg-[#10121499] border-r-[1px] border-solid',
        loading ? 'border-r-transparent' : 'border-r-[#797c814d]'
      )}
    >
      {!loading && (
        <>
          {/* workspace header */}
          <div className="pl-1 w-full h-[49px] flex items-center justify-between">
            <button className="flex items-center gap-1 px-2 py-[3px] rounded-md hover:bg-hover-gray">
              <span className="text-[18px] font-[900] text-white truncate">
                {workspace.name}
              </span>
              <CaretDown color="var(--primary)" size={18} />
            </button>
            <IconButton label="New message" icon={<Compose color="var(--primary)" />} />
          </div>

          <div className="flex flex-col gap-4 overflow-y-auto pb-3">
            {/* nav */}
            <div className="flex flex-col">
              <SidebarButton icon={Threads} title="Threads" />
              <SidebarButton icon={Signal} title="Automations · 3 running" />
              <SidebarButton icon={Files} title="Sessions · 142 imported" />
            </div>

            {/* channels */}
            <div className="flex flex-col">
              <div className="flex items-center justify-between pl-4 pr-2.5 h-7">
                <span className="flex items-center gap-1.5 text-[15px] text-sidebar-gray">
                  <CaretDown color="var(--secondary)" size={14} />
                  Channels
                </span>
                {importing ? (
                  <span className="text-[10px] font-mono text-[#a5a9b0] tabular-nums">
                    materializing · {importPct}%
                  </span>
                ) : (
                  !orgChosen && (
                    <span className="text-[10px] uppercase tracking-wider text-[#a5a9b0] border border-[#797c814d] rounded px-1.5 py-[1px]">
                      draft
                    </span>
                  )
                )}
              </div>
              {workspace.channels.map((ch) => (
                <Reveal key={ch.id}>
                  <button
                    onClick={() => setChannel(ch)}
                    className={clsx(
                      'w-full pl-4 pr-2.5 h-7 rounded-md inline-flex items-center gap-2',
                      channel.id === ch.id
                        ? 'bg-[#414449] text-white'
                        : 'text-sidebar-gray hover:bg-hover-gray',
                      !orgChosen && 'italic opacity-80'
                    )}
                  >
                    <Hash
                      size={16}
                      color={
                        channel.id === ch.id
                          ? 'var(--primary)'
                          : 'var(--secondary)'
                      }
                    />
                    <span className="text-[15px] truncate">{ch.name}</span>
                  </button>
                </Reveal>
              ))}
              {importing && workspace.channels.length < 4 && (
                <div className="pl-4 pr-3 py-1 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#3daa7c] animate-pulse" />
                  <span className="text-[11px] text-[#a5a9b0] italic">
                    more forming from your sessions…
                  </span>
                </div>
              )}
              {!importing && !orgChosen && (
                <p className="pl-4 pr-3 pt-1.5 text-[11px] leading-relaxed text-[#a5a9b0]">
                  Built from your session history — Leverage is asking you to
                  confirm the split.
                </p>
              )}
            </div>

            {/* direct messages */}
            <div className="flex flex-col">
              <div className="flex items-center pl-4 pr-2.5 h-7">
                <span className="flex items-center gap-1.5 text-[15px] text-sidebar-gray">
                  <CaretDown color="var(--secondary)" size={14} />
                  Direct messages
                </span>
              </div>
              <button
                onClick={openDm}
                className={clsx(
                  'w-full pl-3 pr-2.5 h-8 rounded-md inline-flex items-center gap-2',
                  channel.id === DM_CHANNEL.id
                    ? 'bg-[#414449] text-white'
                    : 'text-sidebar-gray hover:bg-hover-gray'
                )}
              >
                <LeverageGlyph />
                <span className="text-[15px] font-bold truncate">Leverage</span>
                <span className="text-[11px] text-[#a5a9b0]">agent</span>
                {dmUnread > 0 && channel.id !== DM_CHANNEL.id && (
                  <span className="ml-auto bg-[#e4f222] text-black text-[11px] font-bold rounded-full px-1.5">
                    {dmUnread}
                  </span>
                )}
              </button>
              <button className="w-full pl-3 pr-2.5 h-8 rounded-md inline-flex items-center gap-2 text-sidebar-gray hover:bg-hover-gray">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[rgba(239,225,245,0.25)] text-[13px] font-bold text-white">
                  A
                </span>
                <span className="text-[15px] truncate">Anis</span>
                <span className="text-[11px] text-[#a5a9b0]">you</span>
              </button>
            </div>
          </div>

          {/* invite card */}
          <div className="mt-auto mb-3 mx-1 rounded-lg border border-[#797c814d] bg-[#1a1d21cc] p-3">
            <div className="text-[13px] font-bold text-white">
              It&apos;s just you here.
            </div>
            <div className="text-[11.5px] leading-relaxed text-[#a5a9b0] mt-0.5">
              Teammates arrive with full context.
            </div>
            <button className="mt-2 w-full h-7 rounded-md border border-[#797c814d] text-[12.5px] font-bold text-sidebar-gray hover:bg-hover-gray inline-flex items-center justify-center gap-1.5">
              <UserAdd size={14} color="var(--secondary)" />
              Invite your team
            </button>
          </div>

          {/* resize handle */}
          <div
            onMouseDown={() => (isDragged.current = true)}
            className="absolute right-0 top-0 h-full w-[3px] cursor-col-resize hover:bg-[#4a90d9]"
          />
        </>
      )}
    </div>
  );
};

export default Sidebar;
