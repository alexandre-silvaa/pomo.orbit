import { MODE_STROKE_CLASS } from '../constants';
import type { ITimerPresentation } from '../types';

type IProgressRingProps = Pick<ITimerPresentation, 'mode' | 'progress' | 'time'>;

const RADIUS = 120;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function ProgressRing({ mode, progress, time }: IProgressRingProps) {
  return (
    <div className='relative flex h-72 w-72 items-center justify-center'>
      <svg viewBox='0 0 280 280' className='absolute inset-0 -rotate-90' aria-hidden='true'>
        <circle cx='140' cy='140' r={RADIUS} fill='none' strokeWidth='10' className='stroke-border' />
        <circle
          cx='140'
          cy='140'
          r={RADIUS}
          fill='none'
          strokeWidth='10'
          strokeLinecap='round'
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
          className={`transition-[stroke-dashoffset] duration-300 ${MODE_STROKE_CLASS[mode]}`}
        />
      </svg>
      <p role='timer' className='font-mono text-6xl font-semibold tabular-nums'>
        {time}
      </p>
    </div>
  );
}
