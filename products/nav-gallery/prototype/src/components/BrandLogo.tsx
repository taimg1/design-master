interface BrandLogoProps {
  href?: string;
  compact?: boolean;
  hideWordmark?: boolean;
  subtitle?: string;
  ariaLabel?: string;
  className?: string;
}

export function BrandLogo({
  href = './index.html',
  compact = false,
  hideWordmark = false,
  subtitle,
  ariaLabel = 'Верес — на головну галереї',
  className = '',
}: BrandLogoProps) {
  return (
    <a
      href={href}
      data-component="logo"
      aria-label={hideWordmark ? ariaLabel : undefined}
      className={`inline-flex min-h-[44px] tablet:min-h-0 items-center gap-12 rounded-md whitespace-nowrap text-text transition-opacity duration-(--duration-hover) ease-out hover:opacity-90 ${
        compact ? 'text-base' : 'text-lg'
      } font-semibold tracking-display ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center justify-center rounded-sm bg-accent text-on-accent font-semibold ${
          compact ? 'h-[28px] w-[28px] text-sm' : 'h-[32px] w-[32px] text-base'
        }`}
      >
        В
      </span>
      {!hideWordmark && (
        <span className="inline-flex items-baseline gap-8">
          <span>Верес</span>
          {subtitle && (
            <span className="text-xs font-medium text-text-muted tracking-body">
              {subtitle}
            </span>
          )}
        </span>
      )}
    </a>
  );
}
