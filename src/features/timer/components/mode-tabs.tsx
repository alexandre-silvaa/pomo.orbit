import { MODES, MODE_BODY_CLASS, MODE_LABELS } from '../constants';
import type { ITimerPresentation } from '../types';

type IModeTabsProps = Pick<ITimerPresentation, 'mode' | 'onSelectMode'>;

export default function ModeTabs({ mode, onSelectMode }: IModeTabsProps) {
  return (
    <div
      role='group'
      aria-label='Modo do timer'
      className='grid w-full max-w-sm grid-cols-3 gap-1 rounded-full bg-surface p-1 sm:w-auto sm:max-w-none'
    >
      {MODES.map(item => (
        <button
          key={item}
          type='button'
          aria-pressed={item === mode}
          onClick={() => onSelectMode(item)}
          className={`flex flex-col items-center justify-center gap-1.5 rounded-full px-2 py-2.5 text-xs transition-colors sm:flex-row sm:gap-2 sm:px-4 sm:py-2 sm:text-sm ${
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
