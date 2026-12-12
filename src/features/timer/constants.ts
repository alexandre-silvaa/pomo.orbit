import type { TimerMode, TimerStatus } from './types';

export const MODES: readonly TimerMode[] = ['focus', 'short', 'long'];

export const MODE_LABELS: Record<TimerMode, string> = {
  focus: 'Foco',
  short: 'Pausa curta',
  long: 'Pausa longa',
};

// Cada modo tem a sua cor: sol (foco), gelo (pausa curta) e aurora (pausa longa).
// Todos com o mesmo tamanho, para os rótulos ficarem alinhados.
export const MODE_BODY_CLASS: Record<TimerMode, string> = {
  focus: 'size-4 bg-sun',
  short: 'size-4 bg-ice',
  long: 'size-4 bg-aurora',
};

export function getToggleLabel(status: TimerStatus, mode: TimerMode): string {
  if (status === 'running') return 'Pausar';
  if (status === 'paused') return 'Continuar';
  return mode === 'focus' ? 'Iniciar foco' : 'Iniciar pausa';
}
