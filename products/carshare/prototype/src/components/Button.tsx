import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from './cx';

/**
 * Pill buttons from styles/carshare/etalon-light (six of eight etalons use pills; Rivian's amber for the one action).
 * primary: amber, the single main action of a block. secondary: ink. ghost: hairline outline. inverse: light pill on
 * the dark tray and footer. Every variant designs hover, focus-visible, active (press 0.97), disabled and loading.
 */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'inverse';
type Size = 'md' | 'sm';

const base =
  'inline-flex items-center justify-center gap-8 rounded-full border font-medium whitespace-nowrap cursor-pointer select-none ' +
  'transition duration-(--duration-fast) ease-out not-disabled:active:scale-97 ' +
  'disabled:cursor-not-allowed aria-busy:cursor-progress';

// md is 50 px tall (12 + 24 line + 1 px border each side), sm is 46 px: both are touch targets on a phone.
// Base sets the width only; each variant sets one border colour (transparent except on ghost and on disabled), where it keeps the silhouette on grey trays.
const sizes: Record<Size, string> = {
  md: 'px-24 py-12 text-base',
  sm: 'px-16 py-12 text-sm',
};

// Disabled is flat and muted; loading (aria-busy on top of disabled) keeps the variant's colour and shows a spinner.
const variants: Record<ButtonVariant, string> = {
  primary:
    'border-transparent bg-accent text-on-accent hover:bg-accent-hover ' +
    'disabled:border-border disabled:bg-surface-alt disabled:text-text-muted aria-busy:border-transparent aria-busy:bg-accent-hover aria-busy:text-on-accent',
  secondary:
    'border-transparent bg-surface-inverse text-text-inverse hover:bg-text-muted ' +
    'disabled:border-border disabled:bg-surface-alt disabled:text-text-muted aria-busy:border-transparent aria-busy:bg-surface-inverse aria-busy:text-text-inverse',
  ghost:
    'border-border-strong text-text hover:bg-surface-alt ' +
    'disabled:border-border disabled:bg-surface-alt disabled:text-text-muted aria-busy:border-border-strong aria-busy:bg-transparent aria-busy:text-text',
  inverse:
    'border-transparent bg-surface text-text hover:bg-border focus-visible:outline-text-inverse ' +
    'disabled:border-text-muted disabled:bg-text-muted disabled:text-text-inverse aria-busy:border-transparent aria-busy:bg-surface aria-busy:text-text',
};

export const buttonClass = (variant: ButtonVariant = 'primary', size: Size = 'md', extra?: string) =>
  cx(base, sizes[size], variants[variant], extra);

export function Spinner() {
  return <span aria-hidden="true" className="spin size-16 shrink-0 rounded-full border-2 border-current border-r-transparent" />;
}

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
      {loading && <Spinner />}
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

/** Text link with an arrow that nudges 4 px on hover (On, etalon-light preview). */
export function ArrowLink({ children, className, tone = 'default', ...rest }:
  { children: ReactNode; className?: string; tone?: 'default' | 'inverse' } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      data-component="link"
      className={cx(
        'group/link inline-flex items-center gap-8 rounded-sm py-12 font-medium underline decoration-transparent underline-offset-8',
        'transition duration-(--duration-fast) ease-out hover:decoration-current active:opacity-70',
        tone === 'inverse' && 'text-text-inverse focus-visible:outline-text-inverse',
        className,
      )}
      {...rest}
    >
      {children}
      <span aria-hidden="true" className="transition-transform duration-(--duration-fast) ease-out group-hover/link:translate-x-4">→</span>
    </a>
  );
}
