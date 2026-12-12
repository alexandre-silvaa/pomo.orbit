import type { IHistoryPresentation } from '../types';

type IStarMapProps = Pick<IHistoryPresentation, 'days'>;

const MAX_STARS = 8;

const STAR_PATH =
  'M12 2c.8 6.2 3.8 9.2 10 10-6.2.8-9.2 3.8-10 10-.8-6.2-3.8-9.2-10-10 6.2-.8 9.2-3.8 10-10Z';

// Cada foco concluído vira uma estrela; o dia de hoje brilha com a cor do modo atual.
export default function StarMap({ days }: IStarMapProps) {
  const chronological = [...days].reverse();
  const lastIndex = chronological.length - 1;

  return (
    <div aria-hidden='true' className='grid grid-cols-7 gap-1 sm:gap-3'>
      {chronological.map((day, index) => {
        const isToday = index === lastIndex;
        const stars = Math.min(day.sessions, MAX_STARS);
        return (
          <div key={day.key} className='flex flex-col items-center gap-3'>
            <div className='flex h-56 flex-col-reverse items-center justify-start gap-1.5'>
              {stars === 0 && (
                <span className='mb-1 size-1.5 rounded-full bg-border' />
              )}
              {Array.from({ length: stars }, (_, star) => (
                <svg
                  key={star}
                  viewBox='0 0 24 24'
                  className={`size-5 sm:size-6 ${isToday ? 'fill-atmosphere' : 'fill-text-muted'}`}
                >
                  <path d={STAR_PATH} />
                </svg>
              ))}
              {day.sessions > MAX_STARS && (
                <span className='text-xs font-semibold text-text'>
                  +{day.sessions - MAX_STARS}
                </span>
              )}
            </div>
            <span
              className={`text-xs sm:text-sm ${isToday ? 'font-semibold text-text' : 'text-text-muted'}`}
            >
              {day.weekday}
            </span>
          </div>
        );
      })}
    </div>
  );
}
