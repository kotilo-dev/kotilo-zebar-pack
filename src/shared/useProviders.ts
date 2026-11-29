import { useSyncExternalStore } from 'react';
import type { ProviderGroup, ProviderGroupConfig } from 'zebar';
import { DEMO } from './demo';

/** Demo mode: the playing track gets a neutral name; one copy per output map keeps the snapshot stable. */
const demoCopies = new WeakMap<object, object>();
function withDemoTrack<M extends object>(map: M): M {
  const media = (map as { media?: { currentSession?: object | null } }).media;
  if (!DEMO || !media?.currentSession) return map;
  let copy = demoCopies.get(map);
  if (!copy) {
    const currentSession = { ...media.currentSession, title: 'Night Drive', artist: 'Kotilo Radio' };
    copy = { ...map, media: { ...media, currentSession } };
    demoCopies.set(map, copy);
  }
  return copy as M;
}

/**
 * Binds a Zebar provider group to React. The group hands out a new `outputMap`
 * object on every update, so it can serve directly as the snapshot.
 * Providers live as long as the widget, so listeners are never removed.
 */
export function useProviderGroup<T extends ProviderGroupConfig>(group: ProviderGroup<T>) {
  return useSyncExternalStore(
    (notify) => {
      group.onOutput(notify);
      return () => {};
    },
    () => withDemoTrack(group.outputMap),
  );
}
