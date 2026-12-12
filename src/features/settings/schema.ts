import * as yup from 'yup';
import type { ISettings } from './types';

const minutes = (max: number) =>
  yup
    .number()
    .typeError('Informe um número')
    .integer('Use um número inteiro')
    .min(1, 'Mínimo de 1')
    .max(max, `Máximo de ${max}`)
    .required('Campo obrigatório');

export const settingsSchema: yup.ObjectSchema<ISettings> = yup.object({
  focusMinutes: minutes(120),
  shortBreakMinutes: minutes(60),
  longBreakMinutes: minutes(60),
  cyclesBeforeLongBreak: minutes(12),
  autoStart: yup.boolean().required(),
});
