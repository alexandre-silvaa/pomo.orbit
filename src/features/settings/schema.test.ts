import { DEFAULT_SETTINGS } from './constants';
import { settingsSchema } from './schema';

describe('settingsSchema', () => {
  it('aceita as configurações padrão', async () => {
    await expect(settingsSchema.isValid(DEFAULT_SETTINGS)).resolves.toBe(true);
  });

  it('rejeita valores abaixo do mínimo', async () => {
    await expect(
      settingsSchema.validate({ ...DEFAULT_SETTINGS, focusMinutes: 0 }),
    ).rejects.toThrow('Mínimo de 1');
  });

  it('rejeita valores acima do máximo', async () => {
    await expect(
      settingsSchema.validate({ ...DEFAULT_SETTINGS, focusMinutes: 121 }),
    ).rejects.toThrow('Máximo de 120');
  });

  it('rejeita números fracionados e NaN', async () => {
    await expect(
      settingsSchema.validate({ ...DEFAULT_SETTINGS, shortBreakMinutes: 2.5 }),
    ).rejects.toThrow('inteiro');
    await expect(
      settingsSchema.validate({ ...DEFAULT_SETTINGS, longBreakMinutes: NaN }),
    ).rejects.toThrow('Informe um número');
  });
});
