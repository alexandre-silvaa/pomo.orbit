'use no memo';
// React Hook Form re-registra os campos a cada render (register devolve um ref novo);
// o React Compiler memoizaria esse ref e o reset() deixaria de atualizar os inputs.

import Button from '@/shared/components/button';
import Field from '@/shared/components/field';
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
      className='flex w-full max-w-md flex-col gap-5 rounded-card border border-border bg-surface p-4 sm:p-6'
    >
      <h1 className='text-2xl font-semibold'>Configurações</h1>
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
      <label className='flex items-center gap-3'>
        <input type='checkbox' {...register('autoStart')} />
        Iniciar o próximo ciclo automaticamente
      </label>
      <div className='flex items-center gap-3'>
        <Button type='submit'>Salvar</Button>
        <Button variant='ghost' onClick={onReset}>
          Restaurar padrão
        </Button>
        {saved && (
          <span role='status' className='text-sm text-success'>
            Salvo!
          </span>
        )}
      </div>
    </form>
  );
}
