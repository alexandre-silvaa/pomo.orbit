import type { BaseSyntheticEvent } from 'react';
import type { FieldErrors, UseFormRegister } from 'react-hook-form';

export type ISettings = {
  readonly focusMinutes: number;
  readonly shortBreakMinutes: number;
  readonly longBreakMinutes: number;
  readonly cyclesBeforeLongBreak: number;
  readonly autoStart: boolean;
};

export type ISettingsContext = {
  readonly settings: ISettings;
  readonly saveSettings: (settings: ISettings) => void;
  readonly resetSettings: () => void;
};

export type ISettingsPresentation = {
  readonly register: UseFormRegister<ISettings>;
  readonly errors: FieldErrors<ISettings>;
  readonly onSubmit: (event?: BaseSyntheticEvent) => void;
  readonly onReset: VoidFunction;
  readonly saved: boolean;
};
