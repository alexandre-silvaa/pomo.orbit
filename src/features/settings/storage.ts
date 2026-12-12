import config from '@/shared/config/config';
import { getStorage, saveStorage } from '@/shared/utils/storage';
import { DEFAULT_SETTINGS } from './constants';
import { settingsSchema } from './schema';
import type { ISettings } from './types';

export function loadSettings(): ISettings {
  const stored = getStorage<unknown>(config.STORAGE.SETTINGS, null);
  return settingsSchema.isValidSync(stored, { strict: true })
    ? (stored as ISettings)
    : DEFAULT_SETTINGS;
}

export function persistSettings(settings: ISettings): void {
  saveStorage(config.STORAGE.SETTINGS, settings);
}
