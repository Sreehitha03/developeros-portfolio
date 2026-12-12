import { create } from 'zustand';

export type AppId =
  | 'about'
  | 'projects'
  | 'experience'
  | 'terminal'
  | 'ide'
  | 'files'
  | 'resume'
  | 'contact'
  | 'settings';

export type ThemeMode = 'system' | 'dark' | 'light';
export type WallpaperId = 'aurora' | 'circuit' | 'grid' | 'minimal';
export type ViewMode = 'os' | 'recruiter';

export interface WindowState {
  id: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface OSState {
  windows: Record<AppId, WindowState>;
  activeWindowId: AppId | null;
  topZ: number;
  theme: ThemeMode;
  wallpaper: WallpaperId;
  viewMode: ViewMode;
  spotlightOpen: boolean;
  activeIdeFile: string;
  activeProjectId: 'tinydb' | 'saga' | 'vulfix';

  openApp: (id: AppId) => void;
  closeApp: (id: AppId) => void;
  minimizeApp: (id: AppId) => void;
  toggleMaximizeApp: (id: AppId) => void;
  focusApp: (id: AppId) => void;
  updateWindowBounds: (
    id: AppId,
    bounds: Partial<Pick<WindowState, 'x' | 'y' | 'width' | 'height'>>,
  ) => void;
  resetLayout: () => void;
  setTheme: (theme: ThemeMode) => void;
  setWallpaper: (wallpaper: WallpaperId) => void;
  setViewMode: (mode: ViewMode) => void;
  setSpotlightOpen: (open: boolean) => void;
  openFileInIde: (path: string) => void;
  selectProject: (id: 'tinydb' | 'saga' | 'vulfix') => void;
}

function createInitialWindows(): Record<AppId, WindowState> {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;

  const usableW = Math.max(vw - 48, 320);
  const usableH = Math.max(vh - 136, 420);

  const leftW = Math.min(500, Math.floor(usableW * 0.45));
  const rightW = Math.min(600, Math.max(360, usableW - leftW - 24));
  const defaultH = Math.min(540, usableH - 16);

  return {
    about: {
      id: 'about',
      title: 'Welcome — SreeOS',
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: 11,
      x: 24,
      y: 20,
      width: leftW,
      height: defaultH,
    },
    terminal: {
      id: 'terminal',
      title: 'Terminal — sreehitha@sreeos',
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: 12,
      x: Math.min(leftW + 44, Math.max(24, vw - rightW - 24)),
      y: 20,
      width: rightW,
      height: defaultH,
    },
    projects: {
      id: 'projects',
      title: 'Projects — Systems Lab',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      x: 72,
      y: 36,
      width: Math.min(820, usableW - 32),
      height: Math.min(590, usableH),
    },
    experience: {
      id: 'experience',
      title: 'Experience & Education',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      x: 110,
      y: 44,
      width: Math.min(720, usableW - 32),
      height: Math.min(560, usableH),
    },
    ide: {
      id: 'ide',
      title: 'Code Studio',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      x: 84,
      y: 32,
      width: Math.min(860, usableW - 32),
      height: Math.min(580, usableH),
    },
    files: {
      id: 'files',
      title: 'Files — /home/sreehitha',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      x: 140,
      y: 52,
      width: Math.min(680, usableW - 32),
      height: Math.min(480, usableH),
    },
    resume: {
      id: 'resume',
      title: 'Resume — Sreehitha Kadaveru',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      x: 120,
      y: 24,
      width: Math.min(760, usableW - 32),
      height: Math.min(610, usableH),
    },
    contact: {
      id: 'contact',
      title: 'Contact & Links',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      x: 180,
      y: 64,
      width: Math.min(540, usableW - 32),
      height: Math.min(480, usableH),
    },
    settings: {
      id: 'settings',
      title: 'Appearance & Wallpapers',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      x: 200,
      y: 72,
      width: Math.min(480, usableW - 32),
      height: Math.min(440, usableH),
    },
  };
}

export const useOSStore = create<OSState>((set) => ({
  windows: createInitialWindows(),
  activeWindowId: 'terminal',
  topZ: 12,
  theme: 'dark',
  wallpaper: 'aurora',
  viewMode: 'os',
  spotlightOpen: false,
  activeIdeFile: '/home/sreehitha/projects/tinydb/wal_recovery.cpp',
  activeProjectId: 'tinydb',

  openApp: (id) =>
    set((state) => {
      const nextZ = state.topZ + 1;
      return {
        topZ: nextZ,
        activeWindowId: id,
        viewMode: 'os',
        windows: {
          ...state.windows,
          [id]: {
            ...state.windows[id],
            isOpen: true,
            isMinimized: false,
            zIndex: nextZ,
          },
        },
      };
    }),

  closeApp: (id) =>
    set((state) => ({
      activeWindowId: state.activeWindowId === id ? null : state.activeWindowId,
      windows: {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          isOpen: false,
          isMinimized: false,
          isMaximized: false,
        },
      },
    })),

  minimizeApp: (id) =>
    set((state) => ({
      activeWindowId: state.activeWindowId === id ? null : state.activeWindowId,
      windows: {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          isMinimized: true,
        },
      },
    })),

  toggleMaximizeApp: (id) =>
    set((state) => {
      const nextZ = state.topZ + 1;
      return {
        topZ: nextZ,
        activeWindowId: id,
        windows: {
          ...state.windows,
          [id]: {
            ...state.windows[id],
            isMaximized: !state.windows[id].isMaximized,
            zIndex: nextZ,
          },
        },
      };
    }),

  focusApp: (id) =>
    set((state) => {
      if (state.activeWindowId === id && !state.windows[id].isMinimized) {
        return state;
      }
      const nextZ = state.topZ + 1;
      return {
        topZ: nextZ,
        activeWindowId: id,
        windows: {
          ...state.windows,
          [id]: {
            ...state.windows[id],
            isMinimized: false,
            zIndex: nextZ,
          },
        },
      };
    }),

  updateWindowBounds: (id, bounds) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          ...bounds,
        },
      },
    })),

  resetLayout: () =>
    set({
      windows: createInitialWindows(),
      activeWindowId: 'terminal',
      topZ: 12,
      viewMode: 'os',
    }),

  setTheme: (theme) => set({ theme }),
  setWallpaper: (wallpaper) => set({ wallpaper }),
  setViewMode: (viewMode) => set({ viewMode }),
  setSpotlightOpen: (spotlightOpen) => set({ spotlightOpen }),

  openFileInIde: (path) =>
    set((state) => {
      const nextZ = state.topZ + 1;
      return {
        activeIdeFile: path,
        topZ: nextZ,
        activeWindowId: 'ide',
        viewMode: 'os',
        windows: {
          ...state.windows,
          ide: {
            ...state.windows.ide,
            isOpen: true,
            isMinimized: false,
            zIndex: nextZ,
          },
        },
      };
    }),

  selectProject: (activeProjectId) =>
    set((state) => {
      const nextZ = state.topZ + 1;
      return {
        activeProjectId,
        topZ: nextZ,
        activeWindowId: 'projects',
        viewMode: 'os',
        windows: {
          ...state.windows,
          projects: {
            ...state.windows.projects,
            isOpen: true,
            isMinimized: false,
            zIndex: nextZ,
          },
        },
      };
    }),
}));
