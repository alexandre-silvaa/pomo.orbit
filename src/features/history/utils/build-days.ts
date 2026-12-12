import { toDateKey } from '@/shared/utils/time';
import type { IHistoryDay, IHistoryStore } from '../types';

const formatLabel = (date: Date) =>
  date.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
  });

const formatWeekday = (date: Date) =>
  date.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');

export function buildDays(
  history: IHistoryStore,
  count: number,
  now = new Date(),
): IHistoryDay[] {
  return Array.from({ length: count }, (_, offset) => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
    const key = toDateKey(date);
    const entry = history[key];
    return {
      key,
      label: formatLabel(date),
      weekday: formatWeekday(date),
      sessions: entry?.sessions ?? 0,
      minutes: entry?.minutes ?? 0,
    };
  });
}
