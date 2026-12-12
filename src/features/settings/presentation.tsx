'use no memo';
// React Hook Form re-registra os campos a cada render (register devolve um ref novo);
// o React Compiler memoizaria esse ref e o reset() deixaria de atualizar os inputs.

import Button from '@/shared/components/button';
import Field from '@/shared/components/field';
import Toggle from '@/shared/components/toggle';
import type { ISettingsPresentation } from './types';

export default function SettingsPresentation({
  register,
  errors,
  onSubmit,
  onReset,
  saved,
}: ISettingsPresentation) {
  const number = { valueAsNumber: true } as const;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className='flex w-full max-w-md flex-col gap-8'
    >
      <h1 className='font-display text-3xl font-bold'>Configurações</h1>

      <fieldset className='flex flex-col gap-5'>
        <legend className='mb-4 font-display text-lg font-semibold'>
          Duração
        </legend>
        <Field
          label='Foco (minutos)'
          type='number'
          error={errors.focusMinutes?.message}
          {...register('focusMinutes', number)}
        />
        <Field
          label='Pausa curta (minutos)'
          type='number'
          error={errors.shortBreakMinutes?.message}
          {...register('shortBreakMinutes', number)}
        />
        <Field
          label='Pausa longa (minutos)'
          type='number'
          error={errors.longBreakMinutes?.message}
          {...register('longBreakMinutes', number)}
        />
        <Field
          label='Focos até a pausa longa'
          type='number'
          error={errors.cyclesBeforeLongBreak?.message}
          {...register('cyclesBeforeLongBreak', number)}
        />
      </fieldset>

      <Toggle
        label='Iniciar o próximo ciclo automaticamente'
        {...register('autoStart')}
      />

      <div className='flex flex-wrap items-center gap-3'>
        <Button type='submit'>Salvar</Button>
        <Button variant='ghost' onClick={onReset}>
          Restaurar padrão
        </Button>
        {saved && (
          <span role='status' className='text-sm text-ice'>
            Salvo!
          </span>
        )}
      </div>
    </form>
  );
}
