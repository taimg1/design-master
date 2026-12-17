import { useRef, useState } from 'react';
import { BrandLogo } from '../components/BrandLogo';
import { Button } from '../components/Button';
import { Icon } from '../components/Icons';
import type { IconName } from '../components/Icons';
import { MobileDrawer } from '../components/MobileDrawer';
import { SIDE_RAIL_FOOTER, SIDE_RAIL_GROUPS } from '../data/siteData';

interface S1IconRailPanelProps {
  activeId: string;
  onSelect: (id: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileDrawerOpen?: boolean;
  onMobileDrawerChange?: (open: boolean) => void;
}

export function S1IconRailPanel({
  activeId,
  onSelect,
  collapsed,
  onToggleCollapse,
  mobileDrawerOpen,
  onMobileDrawerChange,
}: S1IconRailPanelProps) {
  const [internalDrawerOpen, setInternalDrawerOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  const drawerOpen = mobileDrawerOpen ?? internalDrawerOpen;
  const setDrawerOpen = onMobileDrawerChange ?? setInternalDrawerOpen;

  return (
    <aside
      data-section="side-nav"
      aria-label="Бічна навігація S1 · рейка і панель"
      className="sticky top-0 z-30 w-full shrink-0 pt-12 tablet:top-24 tablet:w-auto tablet:pt-0"
    >
      <a href="#main-content" className="skip-link">
        Перейти до вмісту
      </a>

      {/* Mobile compact floating header + off-canvas drawer trigger */}
      <div className="glass-strong flex tablet:hidden h-[56px] w-full items-center justify-between gap-8 rounded-lg pl-12 pr-4">
        <BrandLogo href="./index.html" compact />
        <div className="flex items-center gap-8">
          <Button href="#catalog" variant="primary">
            Почати
          </Button>
          <Button
            buttonRef={menuBtnRef}
            variant="icon"
            aria-label="Відкрити бічне меню"
            aria-expanded={drawerOpen}
            aria-controls="s1-mobile-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <Icon name="menu" size={18} />
          </Button>
        </div>
      </div>

      {/* Desktop collapsible rail (64px) <-> floating glass panel (264px) */}
      <nav
        aria-label={collapsed ? 'Бічна рейка (згорнута)' : 'Бічна панель (розгорнута)'}
        data-collapsed={collapsed ? 'true' : 'false'}
        className={`s1-panel hidden tablet:flex flex-col gap-20 rounded-xl overflow-visible ${
          collapsed
            ? 'glass-strong items-center px-8 py-16'
            : 'glass-panel p-16 px-12'
        }`}
      >
        <div
          className={`flex items-center gap-12 ${
            collapsed ? 'flex-col' : 'justify-between px-4'
          }`}
        >
          <BrandLogo
            href="./index.html"
            hideWordmark={collapsed}
            ariaLabel="Верес — на головну галереї"
          />
          <Button
            variant="icon"
            aria-label={collapsed ? 'Розгорнути панель навігації' : 'Згорнути панель навігації'}
            aria-expanded={!collapsed}
            aria-controls="s1-nav-list"
            onClick={onToggleCollapse}
          >
            <Icon name="panel-left" size={18} />
          </Button>
        </div>

        <div id="s1-nav-list" className="flex flex-1 flex-col gap-20">
          {SIDE_RAIL_GROUPS.map((group, groupIdx) => (
            <div
              key={group.id}
              className={`flex flex-col gap-4 ${
                collapsed && groupIdx > 0 ? 'items-center border-t border-border pt-12' : ''
              } ${collapsed ? 'items-center' : ''}`}
            >
              {!collapsed && (
                <p className="s1-label px-12 text-2xs font-medium uppercase tracking-caps text-text-muted">
                  {group.label}
                </p>
              )}
              <ul className={`flex flex-col gap-4 ${collapsed ? 'items-center' : ''}`}>
                {group.items.map((item) => {
                  const isCurrent = item.id === activeId;
                  const iconName = (item.icon ?? 'grid') as IconName;

                  if (collapsed) {
                    if (item.disabled) {
                      return (
                        <li key={item.id}>
                          <span
                            role="link"
                            aria-disabled="true"
                            aria-label={`${item.label} (недоступно)`}
                            data-component="nav-link"
                            className="rail-item"
                          >
                            <Icon name={iconName} size={18} />
                            <span role="tooltip" className="rail-tip glass-strong">
                              {item.label}
                            </span>
                          </span>
                        </li>
                      );
                    }
                    return (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          aria-label={item.label}
                          aria-current={isCurrent ? 'page' : undefined}
                          data-component="nav-link"
                          onClick={(e) => {
                            e.preventDefault();
                            onSelect(item.id);
                          }}
                          className="rail-item"
                        >
                          <Icon name={iconName} size={18} />
                          {item.hasNews && !isCurrent && (
                            <span
                              aria-hidden="true"
                              className="news-dot absolute top-12 right-12"
                            />
                          )}
                          <span role="tooltip" className="rail-tip glass-strong">
                            {item.label}
                          </span>
                        </a>
                      </li>
                    );
                  }

                  if (item.disabled) {
                    return (
                      <li key={item.id}>
                        <span
                          role="link"
                          aria-disabled="true"
                          data-component="nav-link"
                          className="side-row"
                        >
                          <Icon name={iconName} size={18} />
                          <span className="s1-label min-w-0 flex-1 truncate">{item.label}</span>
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
                        onClick={(e) => {
                          e.preventDefault();
                          onSelect(item.id);
                        }}
                        className="side-row"
                      >
                        <Icon name={iconName} size={18} />
                        <span className="s1-label inline-flex min-w-0 flex-1 items-center gap-8">
                          <span className="truncate">{item.label}</span>
                          {isCurrent && <span className="cur-dot" aria-hidden="true" />}
                        </span>
                        {item.count !== undefined && (
                          <span
                            data-component="badge"
                            className="s1-label inline-flex h-20 min-w-20 items-center justify-center rounded-full bg-surface-active px-4 text-2xs font-semibold text-text"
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
          ))}
        </div>

        <div
          className={`flex flex-col gap-4 border-t border-border pt-12 ${
            collapsed ? 'items-center' : ''
          }`}
        >
          {SIDE_RAIL_FOOTER.map((item) => {
            const isCurrent = item.id === activeId;
            const iconName = (item.icon ?? 'help') as IconName;
            if (collapsed) {
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-label={item.label}
                  aria-current={isCurrent ? 'page' : undefined}
                  data-component="nav-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelect(item.id);
                  }}
                  className="rail-item"
                >
                  <Icon name={iconName} size={18} />
                  <span role="tooltip" className="rail-tip glass-strong">
                    {item.label}
                  </span>
                </a>
              );
            }
            return (
              <a
                key={item.id}
                href={item.href}
                data-component="nav-link"
                aria-current={isCurrent ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onSelect(item.id);
                }}
                className="side-row"
              >
                <Icon name={iconName} size={18} />
                <span className="s1-label inline-flex min-w-0 flex-1 items-center gap-8">
                  <span className="truncate">{item.label}</span>
                  {isCurrent && <span className="cur-dot" aria-hidden="true" />}
                </span>
              </a>
            );
          })}
        </div>
      </nav>

      <MobileDrawer
        id="s1-mobile-drawer"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        triggerRef={menuBtnRef}
        activeId={activeId}
        onSelect={onSelect}
        ariaLabel="Мобільна шухляда S1"
      />
    </aside>
  );
}
