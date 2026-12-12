import { formatTime, toDateKey } from './time';

describe('formatTime', () => {
  it('formata milissegundos como mm:ss', () => {
    expect(formatTime(25 * 60 * 1000)).toBe('25:00');
    expect(formatTime(65_000)).toBe('01:05');
  });

  it('arredonda para cima e nunca fica negativo', () => {
    expect(formatTime(1)).toBe('00:01');
    expect(formatTime(-500)).toBe('00:00');
  });
});

describe('toDateKey', () => {
  it('usa a data local no formato aaaa-mm-dd', () => {
    expect(toDateKey(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });
});
