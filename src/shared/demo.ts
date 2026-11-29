/**
 * Demo mode, for screenshots and videos: personal details on screen are
 * replaced with neutral ones. Network, device and window names, clipboard
 * history, notifications, calendar events, files, processes and recent files
 * come from `src/island/demoData.ts`; to-dos, notes and news feeds are kept
 * apart from the real ones (see `stored.ts`); Windows notifications get no
 * banner. Turned on only by hand, in the island's developer tools:
 * localStorage.setItem('kotilo.demo', '1'), then reload both widgets.
 */
export const DEMO = (() => {
  try {
    return localStorage.getItem('kotilo.demo') === '1';
  } catch {
    return false;
  }
})();

/** The real value, or the neutral stand-in in demo mode. */
export const demo = <T,>(real: T, standIn: T): T => (DEMO ? standIn : real);
