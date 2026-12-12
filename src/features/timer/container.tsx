import { formatTime } from '@/shared/utils/time';
import TimerPresentation from './presentation';
import type { ITimerPresentation } from './types';
import { useTimerContext } from './use-timer-context';

export default function TimerContainer() {
  const timer = useTimerContext();

  const elapsed = timer.totalMs - timer.timeLeftMs;
  const progress = timer.totalMs > 0 ? Math.min(1, Math.max(0, elapsed / timer.totalMs)) : 0;

  const presentationProps: ITimerPresentation = {
    mode: timer.mode,
    status: timer.status,
    time: formatTime(timer.timeLeftMs),
    progress,
    completedFocus: timer.completedFocus,
    onToggle: timer.toggle,
    onReset: timer.reset,
    onSelectMode: timer.selectMode,
  };

  return <TimerPresentation {...presentationProps} />;
}
