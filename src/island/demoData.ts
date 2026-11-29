import type {
  AppSession,
  BtState,
  CalendarEvent,
  ClipItem,
  FileEntry,
  FolderListing,
  ProcessGroup,
  RecentFile,
  StartApp,
  WifiNetwork,
  WinNotification,
} from './system';

/**
 * Neutral stand-ins for what the helpers read from this computer, shown in
 * demo mode (see `src/shared/demo.ts`) so screenshots carry no personal or
 * work details. Nothing here is written anywhere.
 */

const MIN = 60_000;
const HOUR = 60 * MIN;
const now = () => Date.now();

/** Start menu apps shown in demo mode: common ones, so their real icons still load. */
const DEMO_APPS =
  /^(Google Chrome|Microsoft Edge|Firefox|File Explorer|Notepad|Paint|Calculator|Terminal|Windows PowerShell|Settings|Snipping Tool|Photos|Visual Studio Code|Spotify|Clock|Calendar|Mail|Character Map|Task Manager|Control Panel|Microsoft Store|Media Player|Camera|Weather)$/i;

export const demoApps = (apps: StartApp[]) => apps.filter((a) => DEMO_APPS.test(a.name));

export const demoClipboard = (): { enabled: boolean; items: ClipItem[] } => ({
  enabled: true,
  items: [
    'https://github.com/kotilo-dev/kotilo-zebar-pack',
    'npm run build',
    'The meeting moved to 3 pm, same room.',
    'Kotilo: a top bar with a dynamic island for GlazeWM',
    '#1f2335',
  ].map((text, i) => ({ id: `demo-${i}`, kind: 'text', text, image: null, time: now() - (i * 7 + 2) * MIN })),
});

export const demoNotifications = (): { access: string; items: WinNotification[] } => ({
  access: 'Allowed',
  items: [
    { app: 'Calendar', title: 'Design review', body: 'Starts in 15 minutes · Room 2' },
    { app: 'Mail', title: 'Weekly report', body: 'The numbers for this week are ready to look at.' },
    { app: 'Spotify', title: 'New release', body: 'A new album from an artist you follow is out.' },
  ].map((n, i) => ({ ...n, id: 9000 + i, aumid: null, time: now() - (i * 12 + 3) * MIN })),
});

/** Events at fixed times of the local day `day` falls in. */
function eventsOn(day: Date, list: [string, number, number, string | null][]): CalendarEvent[] {
  const base = new Date(day.getFullYear(), day.getMonth(), day.getDate()).getTime();
  return list.map(([subject, from, to, location]) => ({
    subject,
    start: base + from * HOUR,
    end: base + to * HOUR,
    location,
    allDay: false,
    busy: 2,
  }));
}

export function demoCalendarDay(day: Date): CalendarEvent[] {
  const weekday = day.getDay();
  if (weekday === 0 || weekday === 6) return eventsOn(day, [['Lunch with friends', 12.5, 14, null]]);
  return eventsOn(day, [
    ['Team stand-up', 9.5, 9.75, null],
    ['Design review', 14, 15, 'Room 2'],
    ['Focus time', 15.5, 17, null],
  ]);
}

export function demoCalendarEvents(): CalendarEvent[] {
  const today = new Date();
  const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  return [...demoCalendarDay(today), ...demoCalendarDay(tomorrow)];
}

const HOME = 'C:\\Users\\demo';

const place = (name: string): FileEntry => ({
  name,
  path: name === 'Home' ? HOME : `${HOME}\\${name}`,
  kind: 'place',
  size: null,
  time: null,
});
const drive = (name: string, free: number): FileEntry => ({ name, path: `${name}\\`, kind: 'drive', size: free, time: null });

export function demoFolder(path: string | null): FolderListing {
  if (path == null) {
    const items = [
      // The same main folders as scripts/files.ps1 lists.
      ...['Home', 'Desktop', 'Documents', 'Downloads'].map(place),
      drive('C:', 182e9),
      drive('D:', 640e9),
    ];
    return { path: null, parent: null, total: items.length, items };
  }
  const inside = (name: string) => `${path.replace(/\\$/, '')}\\${name}`;
  const folder = (name: string, ago: number): FileEntry => ({ name, path: inside(name), kind: 'folder', size: null, time: now() - ago * HOUR });
  const file = (name: string, size: number, ago: number): FileEntry => ({ name, path: inside(name), kind: 'file', size, time: now() - ago * HOUR });
  const items = [
    folder('Projects', 2),
    folder('Receipts', 50),
    folder('Travel', 300),
    file('Budget 2026.xlsx', 48_200, 5),
    file('Notes.txt', 2_300, 20),
    file('Presentation.pptx', 3_400_000, 70),
    file('Photo.jpg', 2_100_000, 160),
  ];
  const parent = /^[A-Za-z]:\\?$/.test(path) ? null : path.replace(/\\[^\\]*\\?$/, '') || null;
  return { path, parent, total: items.length, items };
}

export const demoRecentFiles = (): RecentFile[] =>
  ['Budget 2026.xlsx', 'Notes.txt', 'Presentation.pptx'].map((name, i) => ({
    name,
    lnk: '',
    target: `${HOME}\\Documents\\${name}`,
    folder: false,
    time: now() - (i + 1) * HOUR,
  }));

export const demoWifi = (): WifiNetwork[] => [
  { ssid: 'Home', signal: 92, secured: true, saved: true, connected: true, profile: 'Home', auth: 'personal' },
  { ssid: 'Home-5G', signal: 78, secured: true, saved: true, connected: false, profile: 'Home-5G', auth: 'personal' },
  { ssid: 'Coffee Shop Guest', signal: 54, secured: false, saved: false, connected: false, profile: null, auth: 'open' },
  { ssid: 'Office', signal: 41, secured: true, saved: false, connected: false, profile: null, auth: 'enterprise' },
  { ssid: 'Neighbour', signal: 23, secured: true, saved: false, connected: false, profile: null, auth: 'personal' },
];

export const demoBluetooth = (): BtState => ({
  radio: 'on',
  devices: [
    { id: 'demo00000001', name: 'Headphones', kind: 'headphones', connected: true, battery: 80, audio: true },
    { id: 'demo00000002', name: 'Keyboard', kind: 'keyboard', connected: true, battery: 60, audio: false },
    { id: 'demo00000003', name: 'Mouse', kind: 'mouse', connected: false, battery: null, audio: false },
    { id: 'demo00000004', name: 'Phone', kind: 'phone', connected: false, battery: null, audio: false },
  ],
});

export const demoAudioSessions = (): AppSession[] => [
  { pid: -1, name: 'Spotify', volume: 80, muted: false },
  { pid: -2, name: 'Google Chrome', volume: 55, muted: false },
];

/** Names for the sound devices in the order Zebar lists them. */
export const demoDeviceName = (kind: 'output' | 'input', index: number) =>
  kind === 'output' ? ['Speakers', 'Headphones', 'Monitor', 'Headset'][index] ?? `Output ${index + 1}` : ['Microphone', 'Headset'][index] ?? `Input ${index + 1}`;

export const demoProcesses = (): { cpu: ProcessGroup[]; memory: ProcessGroup[] } => {
  const list: ProcessGroup[] = [
    { name: 'chrome', count: 14, cpu: 6.2, mb: 1480 },
    { name: 'Code', count: 9, cpu: 3.1, mb: 920 },
    { name: 'Spotify', count: 5, cpu: 1.4, mb: 410 },
    { name: 'explorer', count: 1, cpu: 0.8, mb: 160 },
    { name: 'zebar', count: 6, cpu: 0.6, mb: 240 },
    { name: 'glazewm', count: 1, cpu: 0.2, mb: 30 },
  ];
  return { cpu: [...list].sort((a, b) => b.cpu - a.cpu), memory: [...list].sort((a, b) => b.mb - a.mb) };
};

/** Windows for the window list and the launcher: programs that usually run, so their icons load. */
export const DEMO_WINDOWS: { processName: string; title: string }[] = [
  { processName: 'chrome', title: 'Kotilo Zebar Pack - GitHub - Google Chrome' },
  { processName: 'explorer', title: 'Documents - File Explorer' },
  { processName: 'chrome', title: 'Open-Meteo - Weather Forecast API - Google Chrome' },
  { processName: 'SystemSettings', title: 'Settings' },
  { processName: 'explorer', title: 'Pictures - File Explorer' },
];
