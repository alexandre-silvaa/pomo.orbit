import type { TimerMode, TimerStatus } from './types';

export const MODES: readonly TimerMode[] = ['focus', 'short', 'long'];

export const MODE_LABELS: Record<TimerMode, string> = {
  focus: 'Foco',
  short: 'Pausa curta',
  long: 'Pausa longa',
};

// Cada modo é um corpo celeste: sol (foco), lua (pausa curta) e planeta (pausa longa).
export const MODE_BODY_CLASS: Record<TimerMode, string> = {
  focus: 'size-5 bg-sun',
  short: 'size-3 bg-ice',
  long: 'size-4 bg-aurora',
};

export function getToggleLabel(status: TimerStatus, mode: TimerMode): string {
  if (status === 'running') return 'Pausar';
  if (status === 'paused') return 'Continuar';
  return mode === 'focus' ? 'Iniciar foco' : 'Iniciar pausa';
}
