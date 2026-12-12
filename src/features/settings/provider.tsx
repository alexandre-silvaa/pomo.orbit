import { useState } from 'react';
import type { ReactNode } from 'react';
import { SettingsContext } from './context';
import { DEFAULT_SETTINGS } from './constants';
import { loadSettings, persistSettings } from './storage';
import type { ISettings } from './types';

export default function SettingsProvider({
  children,
}: {
  readonly children: ReactNode;
}) {
  const [settings, setSettings] = useState<ISettings>(loadSettings);

  const saveSettings = (next: ISettings) => {
    setSettings(next);
    persistSettings(next);
  };

  const resetSettings = () => saveSettings(DEFAULT_SETTINGS);

  return (
    <SettingsContext value={{ settings, saveSettings, resetSettings }}>
      {children}
    </SettingsContext>
  );
}
