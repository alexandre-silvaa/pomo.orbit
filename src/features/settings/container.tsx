import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { DEFAULT_SETTINGS } from './constants';
import SettingsPresentation from './presentation';
import { settingsSchema } from './schema';
import type { ISettings, ISettingsPresentation } from './types';
import { useSettings } from './use-settings';

export default function SettingsContainer() {
  const { settings, saveSettings, resetSettings } = useSettings();
  const [saved, setSaved] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ISettings>({
    resolver: yupResolver(settingsSchema),
    defaultValues: settings,
  });

  const onSubmit = (values: ISettings) => {
    saveSettings(values);
    setSaved(true);
  };

  const onReset = () => {
    resetSettings();
    reset(DEFAULT_SETTINGS);
    setSaved(false);
  };

  const presentationProps: ISettingsPresentation = {
    register,
    errors,
    onSubmit: handleSubmit(onSubmit),
    onReset,
    saved,
  };

  return <SettingsPresentation {...presentationProps} />;
}
