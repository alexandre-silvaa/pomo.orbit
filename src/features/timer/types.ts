import type { ISettings } from '@/features/settings';

export type TimerMode = 'focus' | 'short' | 'long';
export type TimerStatus = 'idle' | 'running' | 'paused';

export type ISessionComplete = {
  readonly mode: TimerMode;
  readonly minutes: number;
};

export type IUseTimerParams = {
  readonly settings: ISettings;
  readonly onSessionComplete: (session: ISessionComplete) => void;
};

export type ITimerState = {
  readonly mode: TimerMode;
  readonly status: TimerStatus;
  readonly timeLeftMs: number;
  readonly totalMs: number;
  readonly completedFocus: number;
  readonly toggle: VoidFunction;
  readonly reset: VoidFunction;
  readonly selectMode: (mode: TimerMode) => void;
};

export type ITimerPresentation = {
  readonly mode: TimerMode;
  readonly status: TimerStatus;
  readonly time: string;
  readonly progress: number;
  readonly completedFocus: number;
  readonly onToggle: VoidFunction;
  readonly onReset: VoidFunction;
  readonly onSelectMode: (mode: TimerMode) => void;
};
