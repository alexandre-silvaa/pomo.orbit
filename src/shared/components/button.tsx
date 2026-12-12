import type { ComponentPropsWithRef } from 'react';

type IButtonProps = ComponentPropsWithRef<'button'> & {
  readonly variant?: 'primary' | 'ghost';
};

const VARIANTS = {
  primary:
    'bg-atmosphere text-ink font-semibold shadow-glow hover:brightness-110',
  ghost:
    'border border-border bg-transparent text-text hover:bg-surface-hover',
};

export default function Button({
  variant = 'primary',
  className = '',
  type = 'button',
  ...rest
}: IButtonProps) {
  return (
    <button
      type={type}
      className={`rounded-full px-7 py-3.5 transition disabled:opacity-40 disabled:shadow-none ${VARIANTS[variant]} ${className}`}
      {...rest}
    />
  );
}
