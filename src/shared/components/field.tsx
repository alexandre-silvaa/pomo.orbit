import { useId } from 'react';
import type { ComponentPropsWithRef } from 'react';

type IFieldProps = ComponentPropsWithRef<'input'> & {
  readonly label: string;
  readonly error?: string;
};

export default function Field({ label, error, ...rest }: IFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className='flex flex-col gap-1'>
      <label htmlFor={id} className='text-sm text-text-muted'>
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className='rounded-lg border border-border bg-background px-3 py-2 text-text'
        {...rest}
      />
      {error && (
        <span id={errorId} role='alert' className='text-sm text-error'>
          {error}
        </span>
      )}
    </div>
  );
}
