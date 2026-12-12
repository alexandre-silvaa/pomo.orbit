import config from '@/shared/config/config';
import { DEFAULT_SETTINGS } from './constants';
import { loadSettings, persistSettings } from './storage';

describe('settings storage', () => {
  it('devolve o padrão quando nada foi salvo', () => {
    expect(loadSettings()).toEqual(DEFAULT_SETTINGS);
  });

  it('persiste e recarrega as configurações', () => {
    const custom = { ...DEFAULT_SETTINGS, focusMinutes: 50, autoStart: true };
    persistSettings(custom);
    expect(loadSettings()).toEqual(custom);
  });

  it('ignora dados salvos inválidos', () => {
    localStorage.setItem(config.STORAGE.SETTINGS, '{"focusMinutes":-3}');
    expect(loadSettings()).toEqual(DEFAULT_SETTINGS);
  });
});
