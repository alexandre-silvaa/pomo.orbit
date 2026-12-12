import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  ITimerState,
  IUseTimerParams,
  TimerMode,
  TimerStatus,
} from '../types';
import { durationOf, nextMode } from '../utils/timer';

const TICK_MS = 250;

export function useTimer({
  settings,
  onSessionComplete,
}: IUseTimerParams): ITimerState {
  const [mode, setMode] = useState<TimerMode>('focus');
  const [status, setStatus] = useState<TimerStatus>('idle');
  const [remainingMs, setRemainingMs] = useState(0);
  const [completedFocus, setCompletedFocus] = useState(0);
  const endsAtRef = useRef(0);

  const totalMs = durationOf(mode, settings);
  // Parado, o relógio sempre reflete a duração configurada do modo atual.
  const timeLeftMs = status === 'idle' ? totalMs : remainingMs;

  const startCountdown = (ms: number) => {
    endsAtRef.current = Date.now() + ms;
    setRemainingMs(ms);
    setStatus('running');
  };

  const complete = useCallback(() => {
    // Invalida o prazo atual: ticks antes do próximo render não repetem a conclusão.
    endsAtRef.current = Infinity;
    const nextCompleted = mode === 'focus' ? completedFocus + 1 : completedFocus;
    if (mode === 'focus') setCompletedFocus(nextCompleted);
    onSessionComplete({ mode, minutes: totalMs / 60_000 });

    const next = nextMode(mode, nextCompleted, settings.cyclesBeforeLongBreak);
    setMode(next);
    if (settings.autoStart) {
      const ms = durationOf(next, settings);
      endsAtRef.current = Date.now() + ms;
      setRemainingMs(ms);
    } else {
      setStatus('idle');
    }
  }, [mode, completedFocus, totalMs, settings, onSessionComplete]);

  useEffect(() => {
    if (status !== 'running') return;
    const id = setInterval(() => {
      const left = endsAtRef.current - Date.now();
      if (!Number.isFinite(left)) return;
      if (left <= 0) complete();
      else setRemainingMs(left);
    }, TICK_MS);
    return () => clearInterval(id);
  }, [status, complete]);

  const toggle = () => {
    if (status === 'running') {
      setRemainingMs(Math.max(0, endsAtRef.current - Date.now()));
      setStatus('paused');
    } else {
      startCountdown(status === 'paused' ? remainingMs : totalMs);
    }
  };

  const reset = () => setStatus('idle');

  const selectMode = (next: TimerMode) => {
    setMode(next);
    setStatus('idle');
  };

  return {
    mode,
    status,
    timeLeftMs,
    totalMs,
    completedFocus,
    toggle,
    reset,
    selectMode,
  };
}
