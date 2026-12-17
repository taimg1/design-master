import { useState } from 'react';
import { Button } from '../components/Button';
import { GalleryFooterBar } from '../components/GalleryFooterBar';
import { Icon } from '../components/Icons';
import { DOC_ARTICLES, SECTIONED_GROUPS } from '../data/siteData';
import { S2SectionedPanel } from '../variants/S2SectionedPanel';

const ENABLED_ARTICLE_IDS = SECTIONED_GROUPS.flatMap((g) =>
  g.items.filter((i) => !i.disabled).map((i) => i.id),
);

export function S2Page() {
  const [activeArticleId, setActiveArticleId] = useState('delivery-payment');
  const article = DOC_ARTICLES[activeArticleId] ?? DOC_ARTICLES['delivery-payment'];
  const currentIdx = ENABLED_ARTICLE_IDS.indexOf(article.id);
  const prevId = currentIdx > 0 ? ENABLED_ARTICLE_IDS[currentIdx - 1] : null;
  const nextId =
    currentIdx >= 0 && currentIdx < ENABLED_ARTICLE_IDS.length - 1
      ? ENABLED_ARTICLE_IDS[currentIdx + 1]
      : null;

  return (
    <div className="page-container px-12 tablet:px-24">
      <div className="flex flex-col items-start gap-24 tablet:flex-row tablet:pt-24">
        <S2SectionedPanel
          activeArticleId={activeArticleId}
          onSelectArticle={setActiveArticleId}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <main id="main-content" className="flex flex-col gap-32 pt-8 tablet:pt-0">
            <section data-section="content" className="flex flex-col gap-24">
              <div className="flex flex-wrap items-center justify-between gap-12">
                <p className="text-2xs font-medium uppercase tracking-caps text-text">
                  S2 · Довідка Верес · {article.sectionLabel}
                </p>
                <a
                  href="./index.html"
                  data-component="link"
                  className="inline-flex min-h-[44px] tablet:min-h-0 items-center gap-8 rounded-full px-12 text-sm font-medium text-text underline decoration-border-strong underline-offset-4 transition-colors duration-(--duration-hover) ease-out hover:bg-surface-hover"
                >
                  <Icon name="arrow-left" size={16} />
                  Уся галерея
                </a>
              </div>

              <div className="flex max-w-[68ch] flex-col gap-16">
                <h1 className="text-2xl tablet:text-3xl font-medium tracking-display text-text">
                  {article.title}
                </h1>
                <p className="text-base tablet:text-lg text-text">{article.lead}</p>
              </div>

              {/* Article points inside glass-panel cards over backdrop */}
              <div className="flex max-w-[68ch] flex-col gap-16">
                {article.points.map((pt) => (
                  <article
                    key={pt.heading}
                    data-component="card"
                    className="glass-panel flex flex-col gap-8 rounded-xl p-24"
                  >
                    <h2 className="text-lg font-medium text-text">{pt.heading}</h2>
                    <p className="text-base text-text-muted">{pt.text}</p>
                  </article>
                ))}

                <div className="glass-panel flex flex-col gap-8 rounded-xl border-border-strong p-20">
                  <p className="text-2xs font-medium uppercase tracking-caps text-text-muted">
                    Примітка майстерні
                  </p>
                  <p className="text-base text-text">{article.note}</p>
                </div>
              </div>

              {/* Prev / Next article controls */}
              <div className="flex max-w-[68ch] flex-wrap items-center justify-between gap-12 border-t border-border pt-20">
                {prevId ? (
                  <Button variant="secondary" onClick={() => setActiveArticleId(prevId)}>
                    <Icon name="arrow-left" size={16} />
                    {DOC_ARTICLES[prevId].title}
                  </Button>
                ) : (
                  <span />
                )}
                {nextId && (
                  <Button variant="primary" onClick={() => setActiveArticleId(nextId)}>
                    {DOC_ARTICLES[nextId].title}
                    <Icon name="arrow-right" size={16} />
                  </Button>
                )}
              </div>
            </section>
          </main>

          <GalleryFooterBar currentVariant="S2" />
        </div>
      </div>
    </div>
  );
}
