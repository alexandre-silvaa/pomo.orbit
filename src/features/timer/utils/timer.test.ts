import { DEFAULT_SETTINGS } from '@/features/settings';
import { durationOf, nextMode } from './timer';

describe('durationOf', () => {
  it('converte os minutos de cada modo em milissegundos', () => {
    expect(durationOf('focus', DEFAULT_SETTINGS)).toBe(25 * 60_000);
    expect(durationOf('short', DEFAULT_SETTINGS)).toBe(5 * 60_000);
    expect(durationOf('long', DEFAULT_SETTINGS)).toBe(15 * 60_000);
  });
});

describe('nextMode', () => {
  it('volta ao foco depois de qualquer pausa', () => {
    expect(nextMode('short', 1, 4)).toBe('focus');
    expect(nextMode('long', 4, 4)).toBe('focus');
  });

  it('usa pausa curta até completar o ciclo', () => {
    expect(nextMode('focus', 1, 4)).toBe('short');
    expect(nextMode('focus', 3, 4)).toBe('short');
  });

  it('usa pausa longa a cada N focos', () => {
    expect(nextMode('focus', 4, 4)).toBe('long');
    expect(nextMode('focus', 8, 4)).toBe('long');
  });
});
