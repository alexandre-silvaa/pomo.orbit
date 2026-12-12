import { loadHistory, recordFocusSession } from './storage';

describe('history storage', () => {
  it('começa vazio', () => {
    expect(loadHistory()).toEqual({});
  });

  it('acumula sessões e minutos no mesmo dia', () => {
    const day = new Date(2026, 4, 10, 9);
    recordFocusSession(25, day);
    recordFocusSession(30, day);
    expect(loadHistory()['2026-05-10']).toEqual({ sessions: 2, minutes: 55 });
  });

  it('separa dias diferentes', () => {
    recordFocusSession(25, new Date(2026, 4, 10));
    recordFocusSession(25, new Date(2026, 4, 11));
    expect(Object.keys(loadHistory())).toHaveLength(2);
  });
});
