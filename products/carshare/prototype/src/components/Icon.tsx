import type { LucideIcon } from 'lucide-react';

// One icon set (lucide) and one stroke width (1.5) for the product, from tokens.icon.
export function Icon({ as: Glyph, size = 20, className, filled }: { as: LucideIcon; size?: number; className?: string; filled?: boolean }) {
  return (
    <Glyph
      data-component="icon"
      aria-hidden="true"
      size={size}
      strokeWidth={1.5}
      fill={filled ? 'currentColor' : 'none'}
      className={className}
    />
  );
}
