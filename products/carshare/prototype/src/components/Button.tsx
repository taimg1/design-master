import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from './cx';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'inverse' | 'inverse-ghost';
type Size = 'md' | 'sm';

// Border width lives in base so every variant and state shares the exact same height (50px for md, 46px/38px for sm).
const base =
  'inline-flex items-center justify-center gap-8 rounded-full border font-body font-medium whitespace-nowrap ' +
  'transition-[background-color,color,border-color,transform] duration-(--duration-fast) ease-out cursor-pointer ' +
  'not-disabled:active:scale-97 disabled:cursor-not-allowed aria-disabled:cursor-not-allowed';

const sizes: Record<Size, string> = {
  md: 'px-24 py-12 text-base',
  sm: 'px-16 py-12 text-sm tablet:py-8',
};

// Every variant designs default, hover, focus-visible, active (scale 0.97), disabled and loading (aria-busy + spinner).
// Disabled styles are scoped with not-aria-busy so loading buttons never inherit disabled borders or muted fills.
const variants: Record<ButtonVariant, string> = {
  primary:
    'border-transparent bg-accent text-on-accent not-disabled:hover:bg-accent-hover ' +
    'disabled:not-aria-busy:border-border disabled:not-aria-busy:bg-surface-alt disabled:not-aria-busy:text-text-muted ' +
    'aria-busy:border-transparent aria-busy:bg-accent aria-busy:text-on-accent',
  secondary:
    'border-transparent bg-surface-inverse text-text-inverse not-disabled:hover:bg-text-muted ' +
    'disabled:not-aria-busy:border-border disabled:not-aria-busy:bg-surface-alt disabled:not-aria-busy:text-text-muted ' +
    'aria-busy:border-transparent aria-busy:bg-surface-inverse aria-busy:text-text-inverse',
  ghost:
    'border-border-strong bg-transparent text-text not-disabled:hover:bg-surface-alt ' +
    'disabled:not-aria-busy:border-border disabled:not-aria-busy:bg-surface-alt disabled:not-aria-busy:text-text-muted ' +
    'aria-busy:border-border-strong aria-busy:bg-surface aria-busy:text-text',
  inverse:
    'border-transparent bg-surface text-text not-disabled:hover:bg-surface-alt focus-visible:outline-text-inverse ' +
    'disabled:not-aria-busy:border-border-strong disabled:not-aria-busy:bg-surface-inverse disabled:not-aria-busy:text-text-inverse-muted ' +
    'aria-busy:border-transparent aria-busy:bg-surface aria-busy:text-text',
  'inverse-ghost':
    'border-text-inverse-muted bg-transparent text-text-inverse ' +
    'not-disabled:hover:border-text-inverse not-disabled:hover:bg-surface not-disabled:hover:text-text ' +
    'focus-visible:outline-text-inverse ' +
    'disabled:not-aria-busy:border-border-strong disabled:not-aria-busy:text-text-inverse-muted ' +
    'aria-busy:border-text-inverse aria-busy:text-text-inverse',
};

export const buttonClass = (variant: ButtonVariant = 'primary', size: Size = 'md', extra?: string) =>
  cx(base, sizes[size], variants[variant], extra);

function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="poruch-spin inline-block size-16 shrink-0 rounded-full border-2 border-current border-r-transparent"
    />
  );
}

type Common = { variant?: ButtonVariant; size?: Size; children: ReactNode; className?: string };

export function Button({
  variant = 'primary',
  size = 'md',
  loading,
  className,
  children,
  disabled,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }) {
  return (
    <button
      data-component="button"
      data-variant={variant}
      className={buttonClass(variant, size, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...rest
}: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a data-component="button" data-variant={variant} className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </a>
  );
}
