import Button from '@/shared/components/button';
import ModeTabs from './components/mode-tabs';
import ProgressRing from './components/progress-ring';
import { MODE_LABELS, getToggleLabel } from './constants';
import type { ITimerPresentation } from './types';

export default function TimerPresentation({
  mode,
  status,
  time,
  progress,
  completedFocus,
  onToggle,
  onReset,
  onSelectMode,
}: ITimerPresentation) {
  return (
    <section className='flex flex-col items-center gap-9'>
      <h1 className='sr-only'>Timer — {MODE_LABELS[mode]}</h1>
      <ModeTabs mode={mode} onSelectMode={onSelectMode} />
      <ProgressRing progress={progress} time={time} />
      <div className='flex flex-wrap justify-center gap-3'>
        <Button onClick={onToggle} className='min-w-44'>
          {getToggleLabel(status, mode)}
        </Button>
        <Button variant='ghost' onClick={onReset} disabled={status === 'idle'}>
          Reiniciar
        </Button>
      </div>
      <p className='text-text-muted'>Focos concluídos: {completedFocus}</p>
    </section>
  );
}
