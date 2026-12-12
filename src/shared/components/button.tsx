import type { ComponentPropsWithRef } from 'react';

type IButtonProps = ComponentPropsWithRef<'button'> & {
  readonly variant?: 'primary' | 'ghost';
};

const VARIANTS = {
  primary:
    'bg-primary text-on-primary hover:bg-primary-hover shadow-glow font-semibold',
  ghost:
    'bg-transparent text-text border border-border hover:bg-surface-hover',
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
      className={`rounded-full px-6 py-3 transition-colors disabled:opacity-50 ${VARIANTS[variant]} ${className}`}
      {...rest}
    />
  );
}
