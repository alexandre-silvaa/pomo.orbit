import { MODES, MODE_LABELS } from '../constants';
import type { ITimerPresentation } from '../types';

type IModeTabsProps = Pick<ITimerPresentation, 'mode' | 'onSelectMode'>;

export default function ModeTabs({ mode, onSelectMode }: IModeTabsProps) {
  return (
    <div role='group' aria-label='Modo do timer' className='flex gap-2'>
      {MODES.map(item => (
        <button
          key={item}
          type='button'
          aria-pressed={item === mode}
          onClick={() => onSelectMode(item)}
          className={`rounded-full px-4 py-2 text-sm transition-colors ${
            item === mode
              ? 'bg-surface-hover text-text'
              : 'text-text-muted hover:text-text'
          }`}
        >
          {MODE_LABELS[item]}
        </button>
      ))}
    </div>
  );
}
