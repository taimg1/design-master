import {
  ArrowLeft,
  ArrowRight,
  Bell,
  BookOpen,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Heart,
  House,
  Layers,
  LayoutGrid,
  Lock,
  MapPin,
  Menu,
  Newspaper,
  PanelLeft,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type IconName =
  | 'arrow-left'
  | 'arrow-right'
  | 'bell'
  | 'book'
  | 'chevron-down'
  | 'chevron-right'
  | 'help'
  | 'heart'
  | 'house'
  | 'layers'
  | 'grid'
  | 'lock'
  | 'map-pin'
  | 'menu'
  | 'newspaper'
  | 'panel-left'
  | 'plus'
  | 'search'
  | 'settings'
  | 'bag'
  | 'sparkles'
  | 'users'
  | 'x';

const ICON_MAP: Record<IconName, LucideIcon> = {
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  bell: Bell,
  book: BookOpen,
  'chevron-down': ChevronDown,
  'chevron-right': ChevronRight,
  help: CircleHelp,
  heart: Heart,
  house: House,
  layers: Layers,
  grid: LayoutGrid,
  lock: Lock,
  'map-pin': MapPin,
  menu: Menu,
  newspaper: Newspaper,
  'panel-left': PanelLeft,
  plus: Plus,
  search: Search,
  settings: Settings,
  bag: ShoppingBag,
  sparkles: Sparkles,
  users: Users,
  x: X,
};

interface IconProps {
  name: IconName;
  size?: 16 | 18;
  className?: string;
}

export function Icon({ name, size = 18, className = '' }: IconProps) {
  const Component = ICON_MAP[name];
  return (
    <Component
      size={size}
      strokeWidth={1.5}
      aria-hidden="true"
      data-component="icon"
      className={`shrink-0 ${className}`.trim()}
    />
  );
}
