import { useEffect, useState } from 'react';
import { DEMO } from './demo';

/**
 * Small values the island shares with the bar. The two widgets are separate
 * windows of one origin, so they share `localStorage`; a write in one fires a
 * `storage` event in the other.
 */
export const STORED = {
  /** The News panel's feeds ({url, title}[]) and their last read stories (see `rss.ts`). */
  rssFeeds: 'kotilo.rss.feeds',
  rssCache: 'kotilo.rss.cache',
  bluetooth: 'kotilo.bluetooth',
  timer: 'kotilo.timer',
  todos: 'kotilo.todos',
  awake: 'kotilo.awake',
  notes: 'kotilo.notes',
  /** Bar items the user turned off in the island's settings (see `barItems.ts`). */
  barHidden: 'kotilo.bar.hidden',
  /** How the bar draws workspace buttons (see `workspaceStyle.ts`). */
  workspaceStyle: 'kotilo.bar.workspaceStyle',
  /** Bar look and background opacity (see `barStyle.ts`). */
  barStyle: 'kotilo.bar.style',
  barOpacity: 'kotilo.bar.opacity',
  /** GlazeWM's outer gap at the sides, read by the island, so the floating bar lines up with the windows. */
  wmGaps: 'kotilo.wm.gaps',
  /** The island's current width (body and shoulders), for the hole a see-through bar leaves under it. */
  islandWidth: 'kotilo.island.width',
  /** Cover of the playing track as a data URL, read by the island (see `AlbumArt.tsx`). */
  mediaArt: 'kotilo.media.art',
  /** How many Windows notifications the island lists (muted apps left out), for the bar's bell. */
  notifyCount: 'kotilo.notify.count',
  /** App names whose notifications the island ignores (set in Settings). */
  notifyMuted: 'kotilo.notify.muted',
} as const;

const LOCAL_WRITE = 'kotilo:stored';

/** Personal content that demo mode keeps apart, so a demo never shows or changes the real one. */
const DEMO_APART: readonly string[] = [STORED.todos, STORED.notes, STORED.rssFeeds, STORED.rssCache];

/** Where a value lives in `localStorage`: `kotilo.demo.todos` instead of `kotilo.todos` in demo mode. */
const storageKey = (key: string) => (DEMO && DEMO_APART.includes(key) ? key.replace(/^kotilo\./, 'kotilo.demo.') : key);

export function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(storageKey(key));
    return raw == null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

/** Writes only when the value changed, so the other window sees no empty events. */
export function writeStored(key: string, value: unknown) {
  try {
    const raw = JSON.stringify(value);
    if (localStorage.getItem(storageKey(key)) === raw) return;
    localStorage.setItem(storageKey(key), raw);
    // `storage` fires only in the other windows; tell this one's readers too.
    window.dispatchEvent(new CustomEvent(LOCAL_WRITE, { detail: key }));
  } catch {
    // Storage unavailable: the other widget simply shows nothing for it.
  }
}

/** A value another widget writes, kept current through the `storage` event. */
export function useStored<T>(key: string, fallback: T): T {
  const [value, setValue] = useState(() => readStored(key, fallback));
  useEffect(() => {
    const onStorage = (e: StorageEvent) => e.key === storageKey(key) && setValue(readStored(key, fallback));
    const onLocal = (e: Event) => (e as CustomEvent<string>).detail === key && setValue(readStored(key, fallback));
    window.addEventListener('storage', onStorage);
    window.addEventListener(LOCAL_WRITE, onLocal);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(LOCAL_WRITE, onLocal);
    };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return value;
}
