import type { ISettings } from '@/features/settings';
import type { TimerMode } from '../types';

const MS_PER_MINUTE = 60_000;

export function durationOf(mode: TimerMode, settings: ISettings): number {
  const minutes = {
    focus: settings.focusMinutes,
    short: settings.shortBreakMinutes,
    long: settings.longBreakMinutes,
  }[mode];
  return minutes * MS_PER_MINUTE;
}

export function nextMode(
  mode: TimerMode,
  completedFocus: number,
  cyclesBeforeLongBreak: number,
): TimerMode {
  if (mode !== 'focus') return 'focus';
  return completedFocus % cyclesBeforeLongBreak === 0 ? 'long' : 'short';
}
