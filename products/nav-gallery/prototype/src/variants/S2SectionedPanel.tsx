import { useRef, useState } from 'react';
import { BrandLogo } from '../components/BrandLogo';
import { Button } from '../components/Button';
import { Icon } from '../components/Icons';
import { SearchPill } from '../components/SearchPill';
import { useFocusTrap } from '../lib/useFocusTrap';
import { SECTIONED_GROUPS } from '../data/siteData';

interface S2SectionedPanelProps {
  activeArticleId: string;
  onSelectArticle: (id: string) => void;
}

export function S2SectionedPanel({ activeArticleId, onSelectArticle }: S2SectionedPanelProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [query, setQuery] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(SECTIONED_GROUPS.map((g) => [g.id, g.defaultOpen])),
  );

  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useFocusTrap({
    active: drawerOpen,
    containerRef: drawerRef,
    onEscape: () => setDrawerOpen(false),
    returnFocusRef: menuBtnRef,
    lockScroll: true,
  });

  const normalized = query.trim().toLowerCase();
  const activeGroupId =
    SECTIONED_GROUPS.find((g) => g.items.some((item) => item.id === activeArticleId))?.id ??
    SECTIONED_GROUPS[0].id;

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderGroupsList = (isMobileDrawer: boolean) => {
    const filteredGroups = SECTIONED_GROUPS.map((group) => ({
      ...group,
      items: normalized
        ? group.items.filter(
            (item) =>
              item.label.toLowerCase().includes(normalized) ||
              group.label.toLowerCase().includes(normalized),
          )
        : group.items,
    })).filter((group) => group.items.length > 0);

    if (filteredGroups.length === 0) {
      return (
        <p className="px-12 py-12 text-sm text-text-muted">
          За запитом «{query}» статей не знайдено.
        </p>
      );
    }

    return (
      <div className="flex flex-col gap-8">
        {filteredGroups.map((group) => {
          const isOpen = normalized ? true : Boolean(openGroups[group.id]);
          const panelId = `${isMobileDrawer ? 's2-mob' : 's2-desk'}-group-${group.id}`;
          return (
            <div key={group.id} className="flex flex-col">
              <button
                type="button"
                data-component="accordion"
                aria-expanded={isOpen}
                aria-controls={panelId}
                tabIndex={isMobileDrawer && !drawerOpen ? -1 : 0}
                onClick={() => toggleGroup(group.id)}
                className="flex h-48 tablet:h-40 items-center justify-between gap-8 rounded-md px-12 text-left text-sm font-semibold text-text transition-colors duration-(--duration-hover) ease-out hover:bg-surface-hover cursor-pointer"
              >
                <span className="inline-flex min-w-0 items-center gap-8">
                  <Icon name={group.icon} size={16} className="text-text-muted" />
                  <span className="truncate">{group.label}</span>
                </span>
                <Icon
                  name="chevron-down"
                  size={16}
                  className={`acc-chevron text-text-muted ${isOpen ? '' : '-rotate-90'}`}
                />
              </button>

              <div
                id={panelId}
                data-open={isOpen ? 'true' : 'false'}
                className="acc-panel"
              >
                <ul className="ml-20 flex flex-col gap-4 overflow-hidden border-l border-border pl-8 pt-4 pb-4">
                  {group.items.map((item) => {
                    const isCurrent = item.id === activeArticleId;
                    if (item.disabled) {
                      return (
                        <li key={item.id}>
                          <span
                            role="link"
                            aria-disabled="true"
                            data-component="nav-link"
                            className={isMobileDrawer ? 'drawer-row' : 'side-subrow'}
                          >
                            <span className="truncate">{item.label}</span>
                          </span>
                        </li>
                      );
                    }
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          data-component="nav-link"
                          aria-current={isCurrent ? 'page' : undefined}
                          tabIndex={
                            !isOpen || (isMobileDrawer && !drawerOpen) ? -1 : 0
                          }
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectArticle(item.id);
                            if (isMobileDrawer) setDrawerOpen(false);
                          }}
                          className={isMobileDrawer ? 'drawer-row' : 'side-subrow'}
                        >
                          <span className="inline-flex min-w-0 flex-1 items-center gap-8">
                            <span className="truncate">{item.label}</span>
                            {isCurrent && <span className="cur-dot" aria-hidden="true" />}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <aside
      data-section="side-nav"
      aria-label="Бічна навігація S2 · панель із згортальними розділами"
      className="sticky top-0 z-30 w-full shrink-0 pt-12 tablet:top-24 tablet:w-auto tablet:pt-0"
    >
      <a href="#main-content" className="skip-link">
        Перейти до вмісту
      </a>

      {/* Mobile header bar + trigger */}
      <div className="glass-strong flex tablet:hidden h-[56px] w-full items-center justify-between gap-8 rounded-lg pl-12 pr-4">
        <BrandLogo href="./index.html" compact subtitle="Довідка" />
        <Button
          buttonRef={menuBtnRef}
          variant="icon"
          aria-label="Відкрити розділи довідки"
          aria-expanded={drawerOpen}
          aria-controls="s2-mobile-drawer"
          onClick={() => setDrawerOpen(true)}
        >
          <Icon name="menu" size={18} />
        </Button>
      </div>

      {/* Desktop sectioned glass panel (280px <-> 64px section icon rail) */}
      <nav
        aria-label="Розділи довідки"
        data-collapsed={collapsed ? 'true' : 'false'}
        className={`s2-panel hidden tablet:flex flex-col gap-16 rounded-xl overflow-visible ${
          collapsed ? 'glass-strong items-center px-8 py-16' : 'glass-panel p-16 px-12'
        }`}
      >
        <div
          className={`flex items-center gap-12 ${
            collapsed ? 'flex-col' : 'justify-between px-4'
          }`}
        >
          <BrandLogo
            href="./index.html"
            subtitle="Довідка"
            hideWordmark={collapsed}
            ariaLabel="Верес Довідка — на головну галереї"
          />
          <Button
            variant="icon"
            aria-label={collapsed ? 'Розгорнути розділи довідки' : 'Згорнути панель довідки'}
            aria-expanded={!collapsed}
            aria-controls="s2-nav-groups"
            onClick={() => setCollapsed((c) => !c)}
          >
            <Icon name="panel-left" size={18} />
          </Button>
        </div>

        {collapsed ? (
          <ul id="s2-nav-groups" className="flex flex-col items-center gap-8">
            {SECTIONED_GROUPS.map((group) => {
              const isCurrentSection = group.id === activeGroupId;
              return (
                <li key={group.id}>
                  <button
                    type="button"
                    data-component="nav-link"
                    aria-label={group.label}
                    aria-current={isCurrentSection ? 'page' : undefined}
                    onClick={() => {
                      setCollapsed(false);
                      setOpenGroups((prev) => ({ ...prev, [group.id]: true }));
                    }}
                    className="rail-item"
                  >
                    <Icon name={group.icon} size={18} />
                    <span role="tooltip" className="rail-tip glass-strong">
                      {group.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <div id="s2-nav-groups" className="flex flex-col gap-16">
            <SearchPill
              value={query}
              onChange={setQuery}
              placeholder="Пошук у довідці"
              ariaLabel="Фільтр розділів довідки"
            />
            {renderGroupsList(false)}
          </div>
        )}

        {/* Quiet bottom site-level links (Linear Docs pattern) */}
        <div
          className={`flex flex-col gap-4 border-t border-border pt-12 ${
            collapsed ? 'items-center' : ''
          }`}
        >
          {collapsed ? (
            <a
              href="./index.html"
              aria-label="Уся галерея"
              data-component="nav-link"
              className="rail-item"
            >
              <Icon name="grid" size={18} />
              <span role="tooltip" className="rail-tip glass-strong">
                Уся галерея
              </span>
            </a>
          ) : (
            <>
              <a href="./h1.html" data-component="nav-link" className="side-subrow">
                <Icon name="bag" size={16} />
                <span>Каталог Верес</span>
              </a>
              <a href="./index.html" data-component="nav-link" className="side-subrow">
                <Icon name="arrow-left" size={16} />
                <span>Уся галерея</span>
              </a>
            </>
          )}
        </div>
      </nav>

      {/* Mobile off-canvas sectioned drawer */}
      <div
        aria-hidden="true"
        data-open={drawerOpen ? 'true' : 'false'}
        onClick={() => setDrawerOpen(false)}
        className="drawer-scrim fixed inset-0 z-40 bg-scrim tablet:hidden"
      />
      <div
        ref={drawerRef}
        id="s2-mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Розділи довідки"
        aria-hidden={!drawerOpen}
        data-component="menu"
        data-open={drawerOpen ? 'true' : 'false'}
        className="drawer-sheet glass-strong fixed top-8 bottom-8 left-8 z-50 flex w-[312px] max-w-[calc(100%-16px)] flex-col gap-16 overflow-y-auto rounded-xl p-16 tablet:hidden"
      >
        <div className="flex items-center justify-between gap-12 px-4">
          <BrandLogo href="./index.html" subtitle="Довідка" />
          <Button
            variant="icon"
            aria-label="Закрити довідку"
            tabIndex={drawerOpen ? 0 : -1}
            onClick={() => setDrawerOpen(false)}
          >
            <Icon name="x" size={18} />
          </Button>
        </div>

        <SearchPill
          value={query}
          onChange={setQuery}
          placeholder="Пошук у довідці"
          ariaLabel="Фільтр у мобільній довідці"
        />

        <nav aria-label="Розділи довідки" className="flex-1">
          {renderGroupsList(true)}
        </nav>

        <div className="flex flex-col gap-4 border-t border-border pt-12">
          <a
            href="./index.html"
            data-component="nav-link"
            tabIndex={drawerOpen ? 0 : -1}
            className="drawer-row"
          >
            <Icon name="arrow-left" size={18} />
            <span>Уся галерея</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
