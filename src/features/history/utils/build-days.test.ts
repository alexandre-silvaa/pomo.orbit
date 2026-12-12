import { buildDays } from './build-days';

describe('buildDays', () => {
  const now = new Date(2026, 4, 10, 12);

  it('devolve hoje primeiro e completa dias sem registro com zero', () => {
    const days = buildDays({ '2026-05-10': { sessions: 3, minutes: 75 } }, 3, now);
    expect(days.map(d => d.key)).toEqual(['2026-05-10', '2026-05-09', '2026-05-08']);
    expect(days[0]).toMatchObject({ sessions: 3, minutes: 75 });
    expect(days[1]).toMatchObject({ sessions: 0, minutes: 0 });
  });

  it('atravessa a virada de mês', () => {
    const days = buildDays({}, 2, new Date(2026, 5, 1));
    expect(days[1].key).toBe('2026-05-31');
  });
});
