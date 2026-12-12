import type { ComponentPropsWithRef } from 'react';

type IToggleProps = Omit<ComponentPropsWithRef<'input'>, 'type'> & {
  readonly label: string;
};

export default function Toggle({ label, ...rest }: IToggleProps) {
  return (
    <label className='flex cursor-pointer items-center justify-between gap-4'>
      <span>{label}</span>
      <span className='relative inline-flex shrink-0'>
        <input type='checkbox' role='switch' className='peer sr-only' {...rest} />
        <span
          aria-hidden='true'
          className='h-7 w-12 rounded-full bg-surface-hover transition-colors peer-checked:bg-atmosphere peer-focus-visible:ring-2 peer-focus-visible:ring-atmosphere peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background'
        />
        <span
          aria-hidden='true'
          className='absolute top-1 left-1 size-5 rounded-full bg-text transition-transform peer-checked:translate-x-5 peer-checked:bg-ink'
        />
      </span>
    </label>
  );
}
