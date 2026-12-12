import type { TimerMode, TimerStatus } from './types';

export const MODES: readonly TimerMode[] = ['focus', 'short', 'long'];

export const MODE_LABELS: Record<TimerMode, string> = {
  focus: 'Foco',
  short: 'Pausa curta',
  long: 'Pausa longa',
};

export const TOGGLE_LABELS: Record<TimerStatus, string> = {
  idle: 'Iniciar',
  running: 'Pausar',
  paused: 'Continuar',
};

export const MODE_STROKE_CLASS: Record<TimerMode, string> = {
  focus: 'stroke-primary',
  short: 'stroke-success',
  long: 'stroke-info',
};
