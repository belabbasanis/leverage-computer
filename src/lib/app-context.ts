import { createContext } from 'react';

import type { Channel, Proc, TreeItem, Workspace } from './mock';

export type { Workspace };

export const AppContext = createContext<{
  workspace: Workspace;
  setWorkspace: (workspace: Workspace) => void;
  otherWorkspaces: Workspace[];
  setOtherWorkspaces: (workspaces: Workspace[]) => void;
  channel: Channel;
  setChannel: (channel: Channel) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
  dmUnread: number;
  setDmUnread: (n: number) => void;
  orgChosen: boolean;
  setOrgChosen: (b: boolean) => void;
  /* the machine — boring-vm */
  tree: TreeItem[];
  setTree: (t: TreeItem[]) => void;
  processes: Proc[];
  setProcesses: (p: Proc[] | ((prev: Proc[]) => Proc[])) => void;
  activity: string | null;
  setActivity: (a: string | null) => void;
  showMachine: boolean;
  setShowMachine: (b: boolean) => void;
  uptime: string;
  importing: boolean;
  importPct: number;
}>({} as never);
