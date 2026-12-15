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

// Every variant designs hover, active, focus-visible, disabled and loading. Loading is aria-busy on top of disabled and
// shows the pressed fill, so it reads as "working", while disabled is flat and muted. Hover applies to anything not disabled (links included).
const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-on-accent not-disabled:hover:bg-accent-hover active:bg-surface-inverse ' +
    'disabled:bg-border disabled:text-text-muted aria-busy:bg-accent-hover aria-busy:text-on-accent',
  secondary:
    'border border-border bg-surface text-text not-disabled:hover:border-text-muted active:bg-surface-alt ' +
    'disabled:border-border disabled:bg-surface-alt disabled:text-text-muted ' +
    'aria-busy:border-text-muted aria-busy:bg-surface-alt aria-busy:text-text',
  ghost:
    'text-text underline-offset-4 not-disabled:hover:underline active:text-text-muted disabled:text-text-muted disabled:no-underline ' +
    'aria-busy:text-text aria-busy:underline',
  // Light pill for dark (surface-inverse) chapters, where the pine accent would not stand out.
  inverse:
    'bg-surface text-text not-disabled:hover:bg-surface-alt active:bg-border focus-visible:outline-text-inverse ' +
    'disabled:text-text-muted disabled:opacity-50 ' +
    'aria-busy:bg-surface-alt aria-busy:text-text aria-busy:opacity-100',
  'on-photo':
    'border border-text-inverse text-text-inverse not-disabled:hover:bg-text-inverse not-disabled:hover:text-text active:bg-surface-alt active:text-text ' +
    'focus-visible:outline-text-inverse disabled:border-dashed disabled:opacity-50 ' +
    'aria-busy:border-solid aria-busy:bg-text-inverse aria-busy:text-text aria-busy:opacity-100',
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
