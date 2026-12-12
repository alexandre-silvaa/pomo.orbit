import { MODES, MODE_BODY_CLASS, MODE_LABELS } from '../constants';
import type { ITimerPresentation } from '../types';

type IModeTabsProps = Pick<ITimerPresentation, 'mode' | 'onSelectMode'>;

export default function ModeTabs({ mode, onSelectMode }: IModeTabsProps) {
  return (
    <div
      role='group'
      aria-label='Modo do timer'
      className='flex flex-wrap justify-center gap-1 rounded-full bg-surface p-1'
    >
      {MODES.map(item => (
        <button
          key={item}
          type='button'
          aria-pressed={item === mode}
          onClick={() => onSelectMode(item)}
          className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-sm transition-colors sm:px-4 ${
            item === mode
              ? 'bg-surface-hover text-text'
              : 'text-text-muted hover:text-text'
          }`}
        >
          <span
            aria-hidden='true'
            className={`rounded-full ${MODE_BODY_CLASS[item]}`}
          />
          {MODE_LABELS[item]}
        </button>
      ))}
    </div>
  );
}
