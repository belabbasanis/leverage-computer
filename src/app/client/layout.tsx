'use client';
import { ReactNode, useEffect, useState } from 'react';

import ArrowBack from '@/components/icons/ArrowBack';
import ArrowForward from '@/components/icons/ArrowForward';
import Avatar from '@/components/Avatar';
import Bookmark from '@/components/icons/Bookmark';
import Clock from '@/components/icons/Clock';
import IconButton from '@/components/IconButton';
import Help from '@/components/icons/Help';
import Home from '@/components/icons/Home';
import Plus from '@/components/icons/Plus';
import Messages from '@/components/icons/Messages';
import MoreHoriz from '@/components/icons/MoreHoriz';
import Notifications from '@/components/icons/Notifications';
import RailButton from '@/components/RailButton';
import SearchBar from '@/components/SearchBar';
import WorkspaceLayout from '@/components/WorkspaceLayout';
import WorkspaceSwitcher from '@/components/WorkspaceSwitcher';
import { AppContext } from '@/lib/app-context';
import {
  Channel,
  CHANNELS_BY_PROJECT,
  DM_CHANNEL,
  makeWorkspace,
  MOCK_USER,
  Proc,
  TreeItem,
  FULL_TREE,
  Workspace,
} from '@/lib/mock';

interface LayoutProps {
  children?: ReactNode;
}


const Layout = ({ children }: LayoutProps) => {
  const [loading, setLoading] = useState(true);
  const [workspace, setWorkspaceState] = useState<Workspace>(makeWorkspace([]));
  const setWorkspace = setWorkspaceState as (w: Workspace | ((prev: Workspace) => Workspace)) => void;
  const [channel, setChannel] = useState<Channel>(DM_CHANNEL);
  const [otherWorkspaces, setOtherWorkspaces] = useState<Workspace[]>([]);
  const [dmUnread, setDmUnread] = useState(1);
  const [orgChosen, setOrgChosen] = useState(true);
  const [tree, setTree] = useState<TreeItem[]>([]);
  const [processes, setProcesses] = useState<Proc[]>([
    { name: 'session importer', meta: 'running', done: false },
  ]);
  const [importing, setImporting] = useState(true);
  const [importPct, setImportPct] = useState(8);
  const [activity, setActivity] = useState<string | null>(null);
  const [showMachine, setShowMachine] = useState(true);
  const [uptimeS, setUptimeS] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    const id = setInterval(() => setUptimeS((s) => s + 1), 1000);

    /* the import materializes around the user — never a blocking screen */
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) =>
      timers.push(setTimeout(fn, ms));

    FULL_TREE.forEach((item, i) =>
      at(1200 + i * 900, () => setTree((tr) => [...tr, item]))
    );
    CHANNELS_BY_PROJECT.forEach((ch, i) =>
      at(2500 + i * 1800, () =>
        setWorkspace((w) => makeWorkspace([...w.channels, ch]))
      )
    );
    at(3500, () =>
      setProcesses((p) => [
        ...p,
        { name: 'clusterer', meta: 'running', done: false },
      ])
    );
    at(10500, () => {
      setProcesses([
        { name: 'session importer', meta: '', done: true },
        { name: 'clusterer', meta: '', done: true },
        { name: 'context indexer', meta: 'idle', done: false },
      ]);
      setImporting(false);
      setImportPct(100);
    });
    const pctId = setInterval(
      () => setImportPct((p) => (p < 96 ? p + 7 : p)),
      800
    );

    return () => {
      clearTimeout(t);
      clearInterval(id);
      clearInterval(pctId);
      timers.forEach(clearTimeout);
    };
  }, []);

  const uptime = `${String(Math.floor(uptimeS / 60)).padStart(2, '0')}:${String(
    uptimeS % 60
  ).padStart(2, '0')}`;

  return (
    <AppContext.Provider
      value={{
        workspace,
        setWorkspace,
        otherWorkspaces,
        setOtherWorkspaces,
        channel,
        setChannel,
        loading,
        setLoading,
        dmUnread,
        setDmUnread,
        orgChosen,
        setOrgChosen,
        tree,
        setTree,
        processes,
        setProcesses,
        activity,
        setActivity,
        showMachine,
        setShowMachine,
        uptime,
        importing,
        importPct,
      }}
    >
      <div className="client font-lato w-screen h-screen flex flex-col">
        <div className="absolute w-full h-full bg-theme-gradient" />
        {/* Toolbar */}
        <div className="relative w-full h-10 flex items-center justify-between pr-1">
          <div className="w-[4.375rem] h-10 mr-auto flex-none" />
          {!loading && (
            <div className="flex flex-auto items-center">
              <div className="relative hidden sm:flex flex-none basis-[24%]">
                <div className="flex justify-start basis-full" />
                <div className="flex justify-end basis-full mr-3">
                  <div className="flex gap-1 items-center">
                    <IconButton
                      label="Back"
                      icon={<ArrowBack color="var(--primary)" />}
                      disabled
                    />
                    <IconButton
                      label="Forward"
                      icon={<ArrowForward color="var(--primary)" />}
                      disabled
                    />
                  </div>
                  <div className="flex items-center ml-1">
                    <IconButton label="History" icon={<Clock color="var(--primary)" />} />
                  </div>
                </div>
              </div>
              <SearchBar placeholder={`Search ${workspace?.name}`} />
              <div className="hidden sm:flex flex-[1_0_auto] items-center justify-end mr-1">
                <IconButton label="Help" icon={<Help color="var(--primary)" />} />
              </div>
            </div>
          )}
        </div>
        {/* Main */}
        <div className="w-screen h-[calc(100svh-40px)] grid grid-cols-[70px_auto]">
          {/* Rail */}
          <div className="relative w-[4.375rem] flex flex-col items-center gap-3 pt-2 z-[1000] bg-transparent">
            {!loading && (
              <>
                <WorkspaceSwitcher />
                <div className="relative flex flex-col items-center w-[3.25rem]">
                  <RailButton
                    title="Home"
                    icon={<Home color="var(--primary)" filled />}
                    active
                  />
                  <RailButton
                    title="DMs"
                    icon={<Messages color="var(--primary)" />}
                  />
                  <RailButton
                    title="Activity"
                    icon={<Notifications color="var(--primary)" />}
                  />
                  <RailButton
                    title="Later"
                    icon={<Bookmark color="var(--primary)" />}
                  />
                  <RailButton
                    title="More"
                    icon={<MoreHoriz color="var(--primary)" />}
                  />
                </div>
                <div className="flex flex-col items-center gap-4 mt-auto pb-6 w-full">
                  <div className="cursor-pointer flex items-center justify-center w-9 h-9 rounded-full bg-[#565759]">
                    <Plus color="var(--primary)" />
                  </div>
                  <div className="relative h-9 w-9">
                    <div className="relative w-full h-full">
                      <Avatar
                        width={36}
                        borderRadius={8}
                        fontSize={20}
                        fontWeight={700}
                        data={{
                          name: MOCK_USER.fullName,
                          image: MOCK_USER.imageUrl || null,
                        }}
                      />
                      <span className="absolute w-3.5 h-3.5 rounded-full flex items-center justify-center -bottom-[3px] -right-[3px] bg-[#111215]">
                        <div className="w-[8.5px] h-[8.5px] rounded-full bg-[#3daa7c]" />
                      </span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
          <WorkspaceLayout>{children}</WorkspaceLayout>
        </div>
      </div>
    </AppContext.Provider>
  );
};

export default Layout;
