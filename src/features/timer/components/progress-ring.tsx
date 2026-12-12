import type { ITimerPresentation } from '../types';

type IProgressRingProps = Pick<ITimerPresentation, 'progress' | 'time'>;

const CENTER = 160;
const RADIUS = 130;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

// A órbita se acende conforme o tempo passa e o planeta viaja pelo arco.
export default function ProgressRing({ progress, time }: IProgressRingProps) {
  return (
    <div className='relative flex aspect-square w-[min(78vw,20rem)] items-center justify-center md:w-[min(60vw,24rem)]'>
      <svg viewBox='0 0 320 320' className='absolute inset-0' aria-hidden='true'>
        <circle
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
          fill='none'
          strokeWidth='2'
          className='stroke-border'
        />
        <circle
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
          fill='none'
          strokeWidth='3'
          strokeLinecap='round'
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
          transform={`rotate(-90 ${CENTER} ${CENTER})`}
          className='stroke-atmosphere'
        />
        <g transform={`rotate(${progress * 360} ${CENTER} ${CENTER})`}>
          <circle
            cx={CENTER}
            cy={CENTER - RADIUS}
            r='17'
            className='fill-atmosphere opacity-25'
          />
          <circle
            cx={CENTER}
            cy={CENTER - RADIUS}
            r='9'
            className='fill-atmosphere'
          />
        </g>
      </svg>
      <p
        role='timer'
        className='font-display text-5xl font-bold tracking-tight tabular-nums sm:text-6xl md:text-7xl'
      >
        {time}
      </p>
    </div>
  );
}
