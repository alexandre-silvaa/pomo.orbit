import { getStorage, saveStorage } from './storage';

describe('storage', () => {
  it('salva e lê valores', () => {
    saveStorage('k', { a: 1 });
    expect(getStorage('k', null)).toEqual({ a: 1 });
  });

  it('devolve o fallback quando não há valor', () => {
    expect(getStorage('inexistente', 42)).toBe(42);
  });

  it('devolve o fallback quando o JSON é inválido', () => {
    localStorage.setItem('k', '{quebrado');
    expect(getStorage('k', 'padrao')).toBe('padrao');
  });
});
