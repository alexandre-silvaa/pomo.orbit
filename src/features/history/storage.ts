import config from '@/shared/config/config';
import { getStorage, saveStorage } from '@/shared/utils/storage';
import { toDateKey } from '@/shared/utils/time';
import type { IHistoryStore } from './types';

export function loadHistory(): IHistoryStore {
  return getStorage<IHistoryStore>(config.STORAGE.HISTORY, {});
}

export function recordFocusSession(minutes: number, now = new Date()): void {
  const history = loadHistory();
  const key = toDateKey(now);
  const current = history[key] ?? { sessions: 0, minutes: 0 };
  saveStorage<IHistoryStore>(config.STORAGE.HISTORY, {
    ...history,
    [key]: {
      sessions: current.sessions + 1,
      minutes: current.minutes + minutes,
    },
  });
}
