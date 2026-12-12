import StarMap from './components/star-map';
import type { IHistoryPresentation } from './types';

export default function HistoryPresentation({
  today,
  days,
  todayCaption,
  weekCaption,
  isEmpty,
}: IHistoryPresentation) {
  return (
    <section className='flex w-full max-w-2xl flex-col gap-8'>
      <div>
        <h1 className='font-display text-3xl font-bold'>Histórico</h1>
        <p className='mt-5 flex items-baseline gap-3'>
          <span className='font-display text-7xl font-bold text-atmosphere tabular-nums'>
            {today.sessions}
          </span>
          <span className='text-text-muted'>{todayCaption}</span>
        </p>
        <p className='mt-1 text-sm text-text-muted'>{weekCaption}</p>
      </div>

      <StarMap days={days} />

      {isEmpty && (
        <p>Nenhum foco por aqui. Inicie um timer para marcar a primeira estrela.</p>
      )}

      <table className='sr-only'>
        <caption>Focos concluídos nos últimos dias</caption>
        <thead>
          <tr>
            <th scope='col'>Dia</th>
            <th scope='col'>Focos</th>
            <th scope='col'>Minutos</th>
          </tr>
        </thead>
        <tbody>
          {days.map(day => (
            <tr key={day.key}>
              <th scope='row'>{day.label}</th>
              <td>{day.sessions}</td>
              <td>{day.minutes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
