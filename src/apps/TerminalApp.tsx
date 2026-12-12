import { useCallback, useEffect, useRef } from 'react';
import { Terminal } from '@xterm/xterm';
import { FitAddon } from '@xterm/addon-fit';
import '@xterm/xterm/css/xterm.css';
import { EXPERIENCES, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/profile';
import { getNodeAtPath, resolvePath } from '../data/vfs';
import type { VfsDir } from '../data/vfs';
import { useOSStore } from '../store/useOSStore';
import type { AppId } from '../store/useOSStore';

const QUICK_COMMANDS = [
  'neofetch',
  'projects',
  'tinydb',
  'saga',
  'vulfix',
  'experience',
  'skills',
  'ls',
  'help',
];

const ALL_COMMANDS = [
  'help',
  'neofetch',
  'whoami',
  'pwd',
  'ls',
  'cd',
  'cat',
  'tree',
  'projects',
  'tinydb',
  'saga',
  'vulfix',
  'experience',
  'skills',
  'contact',
  'open',
  'theme',
  'clear',
];

export function TerminalApp() {
  const hostRef = useRef<HTMLDivElement>(null);
  const termRef = useRef<Terminal | null>(null);
  const fitRef = useRef<FitAddon | null>(null);
  const cwdRef = useRef('/home/sreehitha');
  const bufferRef = useRef('');
  const historyRef = useRef<string[]>([]);
  const historyIdxRef = useRef(-1);

  const theme = useOSStore((s) => s.theme);
  const activeWindowId = useOSStore((s) => s.activeWindowId);
  const terminalWindow = useOSStore((s) => s.windows.terminal);
  const openApp = useOSStore((s) => s.openApp);
  const selectProject = useOSStore((s) => s.selectProject);
  const openFileInIde = useOSStore((s) => s.openFileInIde);
  const setTheme = useOSStore((s) => s.setTheme);

  const writePrompt = useCallback((term: Terminal) => {
    const shortCwd = cwdRef.current.replace('/home/sreehitha', '~');
    term.write(`\r\n\x1b[36msreehitha\x1b[0m:\x1b[34m${shortCwd}\x1b[0m$ `);
  }, []);

  const executeCommand = useCallback(
    (term: Terminal, rawCmd: string) => {
      const trimmed = rawCmd.trim();
      if (!trimmed) {
        writePrompt(term);
        return;
      }

      historyRef.current = [trimmed, ...historyRef.current.slice(0, 49)];
      historyIdxRef.current = -1;

      const [cmd, ...args] = trimmed.split(/\s+/);
      const arg = args.join(' ');
      const lower = cmd.toLowerCase();

      const println = (line = '') => term.writeln(line);

      switch (lower) {
        case 'help': {
          println('\r\n\x1b[1;36mSreeOS Shell Commands\x1b[0m');
          println('  \x1b[33mneofetch\x1b[0m         System & developer summary');
          println('  \x1b[33mprojects\x1b[0m         List featured engineering projects');
          println('  \x1b[33mtinydb | saga | vulfix\x1b[0m  Deep-dive project metrics');
          println('  \x1b[33mexperience\x1b[0m       Work history (IBM, Franklin Templeton)');
          println('  \x1b[33mskills\x1b[0m           Technical stack by domain');
          println('  \x1b[33mcontact\x1b[0m          Email, GitHub & LinkedIn');
          println('  \x1b[33mls / cd / cat / tree / pwd\x1b[0m  Explore /home/sreehitha');
          println('  \x1b[33mopen <app|file>\x1b[0m  Launch app (projects, ide, resume) or file');
          println('  \x1b[33mtheme <dark|light>\x1b[0m  Switch OS color theme');
          println('  \x1b[33mclear\x1b[0m            Clear terminal output');
          break;
        }

        case 'neofetch': {
          println('');
          println('  \x1b[1;36mSreeOS v2.6\x1b[0m  (\x1b[36msreehitha@sreeos\x1b[0m)');
          println('  \x1b[90m──────────────────────────────────────────────\x1b[0m');
          println(`  \x1b[33mRole:\x1b[0m       ${PROFILE.title}`);
          println(`  \x1b[33mEducation:\x1b[0m  IIIT Dharwad (CGPA ${PROFILE.education.cgpa})`);
          println('  \x1b[33mStack:\x1b[0m      C++20 • Java 17 • Spring Boot • Kafka');
          println('  \x1b[33mFlagship:\x1b[0m   TinyDB, Saga Engine, VulFix');
          println('  \x1b[33mTip:\x1b[0m        Type \x1b[32mhelp\x1b[0m or click a quick-run pill');
          break;
        }

        case 'whoami': {
          println(`\r\n${PROFILE.name} — ${PROFILE.title} (${PROFILE.location})`);
          break;
        }

        case 'pwd': {
          println(`\r\n${cwdRef.current}`);
          break;
        }

        case 'ls': {
          const targetPath = arg ? resolvePath(cwdRef.current, arg) : cwdRef.current;
          const node = getNodeAtPath(targetPath);
          if (!node) {
            println(`\r\n\x1b[31mls: cannot access '${arg}': No such file or directory\x1b[0m`);
          } else if (node.type === 'file') {
            println(`\r\n${node.name}`);
          } else {
            const items = Object.values(node.children).map((child) =>
              child.type === 'dir' ? `\x1b[34m${child.name}/\x1b[0m` : child.name,
            );
            println(`\r\n${items.join('  ')}`);
          }
          break;
        }

        case 'cd': {
          const targetPath = arg ? resolvePath(cwdRef.current, arg) : '/home/sreehitha';
          const node = getNodeAtPath(targetPath);
          if (node && node.type === 'dir') {
            cwdRef.current = node.path;
            break;
          }
          const appAliasMap: Record<string, AppId> = {
            files: 'files',
            resume: 'resume',
            about: 'about',
            home: 'about',
            ide: 'ide',
            code: 'ide',
            contact: 'contact',
            settings: 'settings',
            theme: 'settings',
          };
          const appKey = arg.trim().toLowerCase();
          const matchedApp = appAliasMap[appKey];
          if (matchedApp) {
            openApp(matchedApp);
            println(`\r\n\x1b[32mOpened ${matchedApp} app.\x1b[0m (Tip: use \x1b[36mopen ${matchedApp}\x1b[0m to launch apps, or \x1b[36mls\x1b[0m to view folders.)`);
          } else {
            println(`\r\n\x1b[31mcd: ${arg}: No such directory\x1b[0m`);
            println("Tip: run \x1b[32mls\x1b[0m to list folders, or \x1b[32mopen <app>\x1b[0m (e.g. \x1b[32mopen files\x1b[0m, \x1b[32mopen resume\x1b[0m).");
          }
          break;
        }

        case 'cat': {
          if (!arg) {
            println('\r\nUsage: cat <file>');
          } else {
            const targetPath = resolvePath(cwdRef.current, arg);
            const node = getNodeAtPath(targetPath);
            if (!node) {
              println(`\r\n\x1b[31mcat: ${arg}: No such file\x1b[0m`);
            } else if (node.type === 'dir') {
              println(`\r\n\x1b[31mcat: ${arg}: Is a directory\x1b[0m`);
            } else {
              println('');
              for (const line of node.content.split('\n')) {
                println(line);
              }
            }
          }
          break;
        }

        case 'tree': {
          const root = getNodeAtPath(cwdRef.current);
          if (root && root.type === 'dir') {
            println(`\r\n\x1b[34m${root.path.replace('/home/sreehitha', '~')}\x1b[0m`);
            const printTree = (dir: VfsDir, prefix: string) => {
              const entries = Object.values(dir.children);
              entries.forEach((entry, idx) => {
                const isLast = idx === entries.length - 1;
                const branch = isLast ? '└── ' : '├── ';
                const name = entry.type === 'dir' ? `\x1b[34m${entry.name}/\x1b[0m` : entry.name;
                println(`${prefix}${branch}${name}`);
                if (entry.type === 'dir') {
                  printTree(entry, `${prefix}${isLast ? '    ' : '│   '}`);
                }
              });
            };
            printTree(root, '');
          }
          break;
        }

        case 'projects': {
          println('\r\n\x1b[1;36mFeatured Systems Projects:\x1b[0m');
          for (const p of PROJECTS) {
            println(`  \x1b[33m• ${p.name}\x1b[0m — ${p.subtitle}`);
            println(`    ${p.tagline}`);
          }
          println('\r\nRun \x1b[32mopen projects\x1b[0m or type \x1b[32mtinydb\x1b[0m / \x1b[32msaga\x1b[0m / \x1b[32mvulfix\x1b[0m.');
          break;
        }

        case 'tinydb':
        case 'saga':
        case 'vulfix': {
          const proj = PROJECTS.find((p) => p.id === lower);
          if (proj) {
            println(`\r\n\x1b[1;36m${proj.name}\x1b[0m — ${proj.subtitle}`);
            println(`\x1b[33mStack:\x1b[0m ${proj.stack.join(', ')}`);
            println(`\x1b[33mMetrics:\x1b[0m ${proj.metrics.map((m) => `${m.label}: ${m.value}`).join(' | ')}`);
            for (const b of proj.bullets) {
              println(`  • ${b}`);
            }
            println(`\r\nTip: run \x1b[32mopen ${lower}\x1b[0m to inspect interactive architecture.`);
          }
          break;
        }

        case 'experience': {
          println('\r\n\x1b[1;36mExperience:\x1b[0m');
          for (const exp of EXPERIENCES) {
            println(`  \x1b[33m${exp.role}\x1b[0m @ ${exp.company} (${exp.period})`);
            println(`  ${exp.highlight} • [${exp.stack.join(', ')}]`);
          }
          break;
        }

        case 'skills': {
          println('\r\n\x1b[1;36mTechnical Skills:\x1b[0m');
          for (const grp of SKILL_GROUPS) {
            println(`  \x1b[33m${grp.category}:\x1b[0m ${grp.items.join(', ')}`);
          }
          break;
        }

        case 'contact': {
          println('\r\n\x1b[1;36mContact Sreehitha:\x1b[0m');
          println(`  Email:    ${PROFILE.email}`);
          println(`  Phone:    ${PROFILE.phone}`);
          println(`  GitHub:   ${PROFILE.githubUrl}`);
          println(`  LinkedIn: ${PROFILE.linkedinUrl}`);
          break;
        }

        case 'open': {
          const target = arg.toLowerCase();
          const validApps: AppId[] = [
            'about',
            'projects',
            'experience',
            'terminal',
            'ide',
            'files',
            'resume',
            'contact',
            'settings',
          ];
          if (target === 'tinydb' || target === 'saga' || target === 'vulfix') {
            selectProject(target);
            println(`\r\nOpened ${target} in Projects Lab.`);
          } else if (validApps.includes(target as AppId)) {
            openApp(target as AppId);
            println(`\r\nLaunched ${target}.`);
          } else if (arg) {
            const path = resolvePath(cwdRef.current, arg);
            const node = getNodeAtPath(path);
            if (node && node.type === 'file') {
              openFileInIde(node.path);
              println(`\r\nOpened ${node.path} in Code Studio.`);
            } else {
              println(`\r\n\x1b[31mopen: '${arg}' not found. Try: projects, experience, ide, files, resume, contact\x1b[0m`);
            }
          } else {
            println('\r\nUsage: open <about|projects|experience|ide|files|resume|contact|file>');
          }
          break;
        }

        case 'theme': {
          if (arg === 'dark' || arg === 'light') {
            setTheme(arg);
            println(`\r\nTheme switched to ${arg}.`);
          } else {
            println('\r\nUsage: theme <dark|light>');
          }
          break;
        }

        case 'clear': {
          term.clear();
          break;
        }

        default: {
          println(`\r\n\x1b[31mCommand not found: ${cmd}\x1b[0m. Type \x1b[32mhelp\x1b[0m for available commands.`);
        }
      }

      writePrompt(term);
    },
    [openApp, openFileInIde, selectProject, setTheme, writePrompt],
  );

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const currentTheme = useOSStore.getState().theme;
    const isDark =
      currentTheme === 'dark' ||
      (currentTheme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

    const term = new Terminal({
      cursorBlink: true,
      cursorStyle: 'block',
      cursorInactiveStyle: 'outline',
      fontFamily: "'JetBrains Mono', ui-monospace, Menlo, monospace",
      fontSize: 13,
      lineHeight: 1.35,
      theme: isDark
        ? {
            background: '#0b111e',
            foreground: '#e2e8f0',
            cursor: '#38bdf8',
            selectionBackground: 'rgba(56, 189, 248, 0.25)',
          }
        : {
            background: '#f8fafc',
            foreground: '#0f172a',
            cursor: '#2563eb',
            selectionBackground: 'rgba(37, 99, 235, 0.2)',
          },
    });

    const fit = new FitAddon();
    term.loadAddon(fit);
    term.open(el);
    fit.fit();

    termRef.current = term;
    fitRef.current = fit;

    executeCommand(term, 'neofetch');
    if (useOSStore.getState().activeWindowId === 'terminal') {
      requestAnimationFrame(() => term.focus());
    }

    const disposable = term.onData((data) => {
      if (data === '\r') {
        const line = bufferRef.current;
        bufferRef.current = '';
        executeCommand(term, line);
      } else if (data === '\x7f') {
        if (bufferRef.current.length > 0) {
          bufferRef.current = bufferRef.current.slice(0, -1);
          term.write('\b \b');
        }
      } else if (data === '\x03') {
        bufferRef.current = '';
        term.write('^C');
        writePrompt(term);
      } else if (data === '\x0c') {
        term.clear();
        writePrompt(term);
      } else if (data === '\x1b[A') {
        const nextIdx = Math.min(historyIdxRef.current + 1, historyRef.current.length - 1);
        const hist = historyRef.current[nextIdx];
        if (hist !== undefined) {
          while (bufferRef.current.length > 0) {
            bufferRef.current = bufferRef.current.slice(0, -1);
            term.write('\b \b');
          }
          historyIdxRef.current = nextIdx;
          bufferRef.current = hist;
          term.write(hist);
        }
      } else if (data === '\x1b[B') {
        const nextIdx = historyIdxRef.current - 1;
        while (bufferRef.current.length > 0) {
          bufferRef.current = bufferRef.current.slice(0, -1);
          term.write('\b \b');
        }
        if (nextIdx >= 0 && historyRef.current[nextIdx] !== undefined) {
          historyIdxRef.current = nextIdx;
          bufferRef.current = historyRef.current[nextIdx];
          term.write(bufferRef.current);
        } else {
          historyIdxRef.current = -1;
        }
      } else if (data === '\t') {
        const current = bufferRef.current.trim();
        if (current && !current.includes(' ')) {
          const match = ALL_COMMANDS.find((c) => c.startsWith(current));
          if (match) {
            const rest = match.slice(current.length);
            bufferRef.current += rest;
            term.write(rest);
          }
        }
      } else if (data >= ' ') {
        bufferRef.current += data;
        term.write(data);
      }
    });

    const observer = new ResizeObserver(() => {
      try {
        fit.fit();
      } catch {
        // Ignore fit errors during unmount
      }
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      disposable.dispose();
      term.dispose();
      termRef.current = null;
      fitRef.current = null;
    };
  }, [executeCommand, writePrompt]);

  useEffect(() => {
    const term = termRef.current;
    if (!term) return;
    const currentTheme = useOSStore.getState().theme;
    const isDark =
      currentTheme === 'dark' ||
      (currentTheme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    term.options.theme = isDark
      ? {
          background: '#0b111e',
          foreground: '#e2e8f0',
          cursor: '#38bdf8',
          selectionBackground: 'rgba(56, 189, 248, 0.25)',
        }
      : {
          background: '#f8fafc',
          foreground: '#0f172a',
          cursor: '#2563eb',
          selectionBackground: 'rgba(37, 99, 235, 0.2)',
        };
  }, [theme]);

  useEffect(() => {
    const term = termRef.current;
    if (!term) return;
    if (activeWindowId === 'terminal' && terminalWindow.isOpen && !terminalWindow.isMinimized) {
      requestAnimationFrame(() => {
        fitRef.current?.fit();
        term.focus();
      });
    }
  }, [activeWindowId, terminalWindow.isOpen, terminalWindow.isMinimized]);

  const runQuickCommand = (cmd: string) => {
    const term = termRef.current;
    if (!term) return;
    while (bufferRef.current.length > 0) {
      bufferRef.current = bufferRef.current.slice(0, -1);
      term.write('\b \b');
    }
    term.write(cmd);
    executeCommand(term, cmd);
    term.focus();
  };

  return (
    <div
      style={{ display: 'flex', flexDirection: 'column', blockSize: '100%' }}
      onMouseDown={() => {
        requestAnimationFrame(() => termRef.current?.focus());
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '6px',
          padding: '8px 12px',
          borderBottom: '1px solid var(--border-subtle)',
          background: 'var(--surface-elevated)',
          flexShrink: 0,
        }}
      >
        <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 600, flexShrink: 0 }}>
          Quick run:
        </span>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runQuickCommand(cmd)}
            style={{
              padding: '3px 9px',
              borderRadius: '999px',
              border: '1px solid var(--border-subtle)',
              background: 'var(--surface-solid)',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            {cmd}
          </button>
        ))}
      </div>

      <div
        ref={hostRef}
        onClick={() => termRef.current?.focus()}
        style={{
          flex: 1,
          minBlockSize: '260px',
          padding: '8px 10px',
          background:
            theme === 'light' ? '#f8fafc' : '#0b111e',
          overflow: 'hidden',
        }}
      />
    </div>
  );
}
