import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from './cx';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'on-photo' | 'inverse';
type Size = 'md' | 'sm';

const base =
  'inline-flex items-center justify-center gap-8 rounded-full font-body font-semibold whitespace-nowrap ' +
  'transition-colors duration-(--duration-base) ease-out cursor-pointer ' +
  'disabled:cursor-not-allowed aria-disabled:cursor-not-allowed';

const sizes: Record<Size, string> = {
  md: 'px-24 py-12 text-base',
  sm: 'px-16 py-8 text-sm',
};

// Every variant designs hover, active, focus-visible and disabled; loading is aria-busy on top of disabled.
const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-on-accent hover:bg-accent-hover active:bg-surface-inverse ' +
    'disabled:bg-border disabled:text-text-muted aria-busy:bg-accent-hover aria-busy:text-on-accent',
  secondary:
    'border border-border bg-surface text-text hover:border-text-muted active:bg-surface-alt ' +
    'disabled:border-border disabled:bg-surface-alt disabled:text-text-muted',
  ghost:
    'text-text underline-offset-4 hover:underline active:text-text-muted disabled:text-text-muted disabled:no-underline',
  // Light pill for dark (surface-inverse) chapters, where the pine accent would not stand out.
  inverse:
    'bg-surface text-text hover:bg-surface-alt active:bg-border focus-visible:outline-text-inverse ' +
    'disabled:bg-surface-alt disabled:text-text-muted',
  'on-photo':
    'border border-text-inverse text-text-inverse hover:bg-text-inverse hover:text-text active:bg-surface-alt active:text-text ' +
    'focus-visible:outline-text-inverse disabled:text-text-inverse',
};

export const buttonClass = (variant: ButtonVariant = 'primary', size: Size = 'md', extra?: string) =>
  cx(base, sizes[size], variants[variant], extra);

type Common = { variant?: ButtonVariant; size?: Size; children: ReactNode; className?: string };

export function Button({ variant = 'primary', size = 'md', loading, className, children, disabled, ...rest }:
  Common & ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }) {
  return (
    <button
      data-component="button"
      data-variant={variant}
      className={buttonClass(variant, size, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {children}
    </button>
  );
}

export function ButtonLink({ variant = 'primary', size = 'md', className, children, ...rest }:
  Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a data-component="button" data-variant={variant} className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </a>
  );
}
