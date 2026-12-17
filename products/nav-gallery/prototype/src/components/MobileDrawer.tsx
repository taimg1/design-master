import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { BrandLogo } from './BrandLogo';
import { Button } from './Button';
import { Icon } from './Icons';
import type { IconName } from './Icons';
import { SearchPill } from './SearchPill';
import { useFocusTrap } from '../lib/useFocusTrap';
import type { NavLinkItem } from '../data/siteData';
import { SIDE_RAIL_FOOTER, SIDE_RAIL_GROUPS } from '../data/siteData';

export interface DrawerGroup {
  id: string;
  label: string;
  items: NavLinkItem[];
}

interface MobileDrawerProps {
  id: string;
  open: boolean;
  onClose: () => void;
  triggerRef?: RefObject<HTMLElement | null>;
  groups?: DrawerGroup[];
  footerItems?: NavLinkItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  contained?: boolean;
  autoFocus?: boolean;
  trapFocus?: boolean;
  ariaLabel?: string;
}

export function MobileDrawer({
  id,
  open,
  onClose,
  triggerRef,
  groups = SIDE_RAIL_GROUPS,
  footerItems = SIDE_RAIL_FOOTER,
  activeId = 'catalog',
  onSelect,
  contained = false,
  autoFocus = true,
  trapFocus = !contained,
  ariaLabel = 'Мобільне меню',
}: MobileDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');

  useFocusTrap({
    active: open && trapFocus,
    containerRef: drawerRef,
    onEscape: onClose,
    returnFocusRef: triggerRef,
    autoFocus,
    lockScroll: !contained,
  });

  // For non-modal contained preview drawers, allow Escape to close when focus is inside the drawer.
  useEffect(() => {
    if (!open || trapFocus) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (drawerRef.current && drawerRef.current.contains(document.activeElement)) {
        event.preventDefault();
        onClose();
        triggerRef?.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, trapFocus, onClose, triggerRef]);

  const normalized = query.trim().toLowerCase();
  const filteredGroups = groups
    .map((group) => ({
      ...group,
      items: normalized
        ? group.items.filter((item) => item.label.toLowerCase().includes(normalized))
        : group.items,
    }))
    .filter((group) => group.items.length > 0);

  const positioning = contained ? 'absolute' : 'fixed';

  return (
    <>
      <div
        aria-hidden="true"
        data-open={open ? 'true' : 'false'}
        onClick={onClose}
        className={`drawer-scrim ${positioning} inset-0 z-40 bg-scrim ${contained ? 'rounded-xl' : ''}`}
      />
      <div
        ref={drawerRef}
        id={id}
        role={contained ? 'region' : 'dialog'}
        aria-modal={contained ? undefined : 'true'}
        aria-label={ariaLabel}
        aria-hidden={!open}
        data-component="menu"
        data-open={open ? 'true' : 'false'}
        className={`drawer-sheet glass-strong ${positioning} top-8 bottom-8 left-8 z-50 flex w-[312px] max-w-[calc(100%-16px)] flex-col gap-16 overflow-y-auto rounded-xl p-16`}
      >
        <div className="flex items-center justify-between gap-12 px-4">
          <BrandLogo href="./index.html" />
          <Button
            variant="icon"
            aria-label="Закрити меню"
            onClick={onClose}
            tabIndex={open ? 0 : -1}
          >
            <Icon name="x" size={18} />
          </Button>
        </div>

        <SearchPill
          value={query}
          onChange={setQuery}
          placeholder="Пошук у каталозі"
          ariaLabel="Пошук у меню"
        />

        <nav aria-label="Розділи сайту" className="flex flex-1 flex-col gap-20">
          {filteredGroups.length === 0 ? (
            <p className="px-12 py-12 text-sm text-text-muted">
              За запитом «{query}» нічого не знайдено.
            </p>
          ) : (
            filteredGroups.map((group) => (
              <div key={group.id} className="flex flex-col gap-4">
                <p className="px-12 text-2xs font-medium uppercase tracking-caps text-text-muted">
                  {group.label}
                </p>
                <ul className="flex flex-col gap-4">
                  {group.items.map((item) => {
                    const isCurrent = item.id === activeId;
                    const iconName = (item.icon ?? 'grid') as IconName;
                    if (item.disabled) {
                      return (
                        <li key={item.id}>
                          <span
                            role="link"
                            aria-disabled="true"
                            data-component="nav-link"
                            className="drawer-row"
                          >
                            <Icon name={iconName} size={18} />
                            <span className="flex-1 truncate">{item.label}</span>
                          </span>
                        </li>
                      );
                    }
                    return (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          data-component="nav-link"
                          aria-current={isCurrent ? 'page' : undefined}
                          tabIndex={open ? 0 : -1}
                          onClick={(e) => {
                            if (item.href.startsWith('#')) {
                              e.preventDefault();
                              onSelect?.(item.id);
                              onClose();
                            }
                          }}
                          className="drawer-row"
                        >
                          <Icon name={iconName} size={18} />
                          <span className="inline-flex min-w-0 flex-1 items-center gap-8">
                            <span className="truncate">{item.label}</span>
                            {isCurrent && <span className="cur-dot" aria-hidden="true" />}
                          </span>
                          {item.count !== undefined && (
                            <span
                              data-component="badge"
                              className="inline-flex h-20 min-w-20 items-center justify-center rounded-full bg-surface-active px-4 text-2xs font-semibold text-text"
                            >
                              {item.count}
                            </span>
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </nav>

        {footerItems.length > 0 && (
          <div className="flex flex-col gap-4 border-t border-border pt-12">
            {footerItems.map((item) => {
              const iconName = (item.icon ?? 'help') as IconName;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  data-component="nav-link"
                  tabIndex={open ? 0 : -1}
                  onClick={(e) => {
                    if (item.href.startsWith('#')) {
                      e.preventDefault();
                      onSelect?.(item.id);
                      onClose();
                    }
                  }}
                  className="drawer-row"
                >
                  <Icon name={iconName} size={18} />
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.count !== undefined && (
                    <span
                      data-component="badge"
                      className="inline-flex h-20 min-w-20 items-center justify-center rounded-full bg-surface-active px-4 text-2xs font-semibold text-text"
                    >
                      {item.count}
                    </span>
                  )}
                </a>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
