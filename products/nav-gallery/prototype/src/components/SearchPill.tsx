import { useEffect, useRef } from 'react';
import { Icon } from './Icons';

interface SearchPillProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  shortcut?: string;
  enableGlobalShortcut?: boolean;
  disabled?: boolean;
  error?: string;
  forceState?: 'hover' | 'focus-visible' | 'active';
  className?: string;
}

export function SearchPill({
  value = '',
  onChange,
  placeholder = 'Пошук у каталозі',
  ariaLabel = 'Пошук у каталозі',
  shortcut,
  enableGlobalShortcut = false,
  disabled = false,
  error,
  forceState,
  className = '',
}: SearchPillProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!enableGlobalShortcut || disabled) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enableGlobalShortcut, disabled]);

  const shellClasses = disabled
    ? 'bg-surface-hover border-border text-text-disabled cursor-not-allowed'
    : error
      ? 'glass-control border-danger text-text hover:bg-surface-active'
      : 'glass-control text-text hover:bg-surface-active';

  return (
    <div className={`flex flex-col gap-4 ${className}`.trim()}>
      <label
        data-component="search-bar"
        data-force={forceState}
        className={`flex h-48 tablet:h-40 items-center gap-8 rounded-full border pl-16 pr-8 text-sm transition-[background-color,border-color] duration-(--duration-hover) ease-out ${shellClasses}`.trim()}
      >
        <Icon
          name="search"
          size={18}
          className={disabled ? 'text-text-disabled' : 'text-text-muted'}
        />
        <input
          ref={inputRef}
          type="search"
          value={value}
          disabled={disabled}
          aria-label={ariaLabel}
          aria-invalid={error ? 'true' : undefined}
          placeholder={placeholder}
          onChange={(e) => onChange?.(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              if (value && onChange) {
                onChange('');
              } else {
                inputRef.current?.blur();
              }
            }
          }}
          className={`h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-text-muted ${
            disabled ? 'cursor-not-allowed text-text-disabled placeholder:text-text-disabled' : 'text-text'
          }`}
        />
        {value && !disabled && onChange && (
          <button
            type="button"
            aria-label="Очистити пошук"
            data-component="button"
            onClick={() => {
              onChange('');
              inputRef.current?.focus();
            }}
            className="inline-flex h-48 w-48 tablet:h-24 tablet:w-24 items-center justify-center rounded-full text-text-muted transition-colors duration-(--duration-hover) ease-out hover:bg-surface-active hover:text-text"
          >
            <Icon name="x" size={16} />
          </button>
        )}
        {shortcut && !value && (
          <kbd
            aria-hidden="true"
            className={`inline-flex h-24 shrink-0 items-center rounded-sm px-8 text-xs font-medium ${
              disabled
                ? 'bg-surface-hover text-text-disabled'
                : 'bg-surface-active text-text'
            }`}
          >
            {shortcut}
          </kbd>
        )}
      </label>
      {error && (
        <span role="alert" className="px-12 text-xs text-danger">
          {error}
        </span>
      )}
    </div>
  );
}
