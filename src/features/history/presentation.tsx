import type { IHistoryPresentation } from './types';

export default function HistoryPresentation({
  today,
  days,
  totalSessions,
}: IHistoryPresentation) {
  return (
    <section className='flex w-full max-w-md flex-col gap-5 rounded-card border border-border bg-surface p-4 sm:p-6'>
      <h1 className='text-2xl font-semibold'>Histórico</h1>
      <p>
        Hoje: <strong>{today.sessions}</strong> focos ({today.minutes} min)
      </p>
      <p className='text-text-muted'>
        Últimos 7 dias: {totalSessions} focos concluídos
      </p>
      <ul className='flex flex-col divide-y divide-border'>
        {days.map(day => (
          <li key={day.key} className='flex justify-between py-2'>
            <span className='capitalize'>{day.label}</span>
            <span className='text-text-muted'>
              {day.sessions} focos · {day.minutes} min
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
