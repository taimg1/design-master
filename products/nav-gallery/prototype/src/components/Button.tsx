import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode, Ref } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'icon';

interface BaseProps {
  variant?: ButtonVariant;
  forceState?: 'hover' | 'focus-visible' | 'active';
  badge?: string | number;
  className?: string;
  children?: ReactNode;
}

type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    href?: undefined;
    buttonRef?: Ref<HTMLButtonElement>;
  };

type ButtonAsAnchor = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & {
    href: string;
    disabled?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

function getClasses(variant: ButtonVariant, disabled: boolean) {
  const base =
    'relative inline-flex items-center justify-center gap-8 rounded-full text-sm font-medium whitespace-nowrap border transition-[background-color,color,border-color,transform] duration-(--duration-hover) ease-out';
  const press = disabled ? '' : 'cursor-pointer active:scale-[0.97] active:duration-(--duration-press)';

  if (variant === 'icon') {
    const size = 'h-[44px] w-[44px] tablet:h-40 tablet:w-40 shrink-0';
    if (disabled) {
      return `${base} ${size} border-transparent bg-surface-hover text-text-disabled cursor-not-allowed`;
    }
    return `${base} ${size} ${press} glass-control text-text hover:bg-surface-active`;
  }

  const size = 'h-[44px] tablet:h-40 px-16';
  if (disabled) {
    return variant === 'ghost'
      ? `${base} ${size} border-transparent text-text-disabled cursor-not-allowed`
      : `${base} ${size} border-transparent bg-surface-hover text-text-disabled cursor-not-allowed`;
  }

  if (variant === 'primary') {
    return `${base} ${size} ${press} border-transparent bg-accent text-on-accent hover:bg-accent-hover`;
  }
  if (variant === 'secondary') {
    return `${base} ${size} ${press} glass-control border-border-strong text-text hover:bg-surface-active`;
  }
  return `${base} ${size} ${press} border-transparent text-text-muted hover:bg-surface-hover hover:text-text`;
}

export function Button(props: ButtonProps) {
  const { variant = 'primary', forceState, badge, className = '', children } = props;
  const isDisabled = Boolean(props.disabled);
  const classes = `${getClasses(variant, isDisabled)} ${className}`.trim();

  const badgeEl =
    badge !== undefined ? (
      <span
        aria-hidden="true"
        data-component="badge"
        data-solid-bg="true"
        className="absolute top-4 right-4 inline-flex h-16 min-w-16 items-center justify-center rounded-full bg-danger px-4 text-2xs font-semibold text-on-accent"
      >
        {badge}
      </span>
    ) : null;

  if ('href' in props && props.href !== undefined) {
    const {
      variant: _v,
      forceState: _f,
      badge: _b,
      className: _c,
      children: _ch,
      disabled,
      href,
      ...rest
    } = props;
    return (
      <a
        href={disabled ? undefined : href}
        aria-disabled={disabled ? 'true' : undefined}
        tabIndex={disabled ? -1 : rest.tabIndex}
        data-component="button"
        data-force={forceState}
        className={classes}
        {...rest}
      >
        {children}
        {badgeEl}
      </a>
    );
  }

  const {
    variant: _v,
    forceState: _f,
    badge: _b,
    className: _c,
    children: _ch,
    buttonRef,
    type = 'button',
    ...rest
  } = props;

  return (
    <button
      ref={buttonRef}
      type={type}
      data-component="button"
      data-force={forceState}
      className={classes}
      {...rest}
    >
      {children}
      {badgeEl}
    </button>
  );
}
