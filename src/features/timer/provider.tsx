import { useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';
import { recordFocusSession } from '@/features/history';
import { useSettings } from '@/features/settings';
import config from '@/shared/config/config';
import { playBeep } from '@/shared/utils/beep';
import { formatTime } from '@/shared/utils/time';
import { MODE_LABELS } from './constants';
import { TimerContext } from './context';
import { useTimer } from './hooks/use-timer';
import type { ISessionComplete } from './types';

export default function TimerProvider({
  children,
}: {
  readonly children: ReactNode;
}) {
  const { settings } = useSettings();

  const onSessionComplete = useCallback(({ mode, minutes }: ISessionComplete) => {
    playBeep();
    if (mode === 'focus') recordFocusSession(minutes);
  }, []);

  const timer = useTimer({ settings, onSessionComplete });
  const { status, mode, timeLeftMs } = timer;

  useEffect(() => {
    // O CSS global usa o modo para trocar a cor da atmosfera da tela.
    document.documentElement.dataset.mode = mode;
  }, [mode]);

  useEffect(() => {
    document.title =
      status === 'running'
        ? `${formatTime(timeLeftMs)} · ${MODE_LABELS[mode]}`
        : config.APP_NAME;
  }, [status, mode, timeLeftMs]);

  return <TimerContext value={timer}>{children}</TimerContext>;
}
