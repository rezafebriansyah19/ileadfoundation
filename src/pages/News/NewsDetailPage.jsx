import { useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHero from '@/components/sections/PageHero';
import Button from '@/components/common/Button';
import LoadingState from '@/components/common/LoadingState';
import EmptyState from '@/components/common/EmptyState';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import useFoundationData from '@/hooks/useFoundationData';
import useLocalizedValue from '@/hooks/useLocalizedValue';
import { foundationService } from '@/services/foundationService';
import { ROUTES } from '@/utils/constants';
import shared from '@/styles/sharedPages.module.css';

function NewsDetailPage() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const { pick } = useLocalizedValue();
  useDocumentTitle('pages.newsDetail.title');

  const { data: article, loading } = useFoundationData(
    () => foundationService.getNewsBySlug(slug),
    [slug]
  );

  if (loading) {
    return (
      <section className="section">
        <div className="container">
          <LoadingState />
        </div>
      </section>
    );
  }

  if (!article) {
    return (
      <section className="section">
        <div className="container">
          <EmptyState description={t('pages.newsDetail.notFound')} />
          <div style={{ marginTop: '1.5rem' }}>
            <Button to={ROUTES.NEWS} variant="outline">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>{t('actions.backToList')}</span>
            </Button>
          </div>
        </div>
      </section>
    );
  }

  const paragraphs = pick(article.content);

  return (
    <div>
      <PageHero
        eyebrow={pick(article.category)}
        title={pick(article.title)}
        subtitle={pick(article.excerpt)}
        breadcrumbItems={[
          { label: t('nav.news'), to: ROUTES.NEWS },
          { label: pick(article.title) },
        ]}
        backgroundImage={article.image}
      />

      <section className="section">
        <div className="container">
          <div className={shared.detailLayout}>
            <article>
              <img
                src={article.image}
                alt={pick(article.title)}
                className={shared.detailImage}
              />
              <div className={shared.prose}>
                {Array.isArray(paragraphs) &&
                  paragraphs.map((p) => <p key={p}>{p}</p>)}
              </div>
            </article>

            <aside className={shared.metaBox}>
              <div className={shared.metaRow}>
                <span className={shared.metaLabel}>{t('pages.newsDetail.publishedAt')}</span>
                <span className={shared.metaValue}>{article.date}</span>
              </div>
              <div className={shared.metaRow}>
                <span className={shared.metaLabel}>{t('pages.newsDetail.author')}</span>
                <span className={shared.metaValue}>{pick(article.author)}</span>
              </div>
              <Button to={ROUTES.NEWS} variant="outline" size="md">
                <ArrowLeft size={16} aria-hidden="true" />
                <span>{t('actions.backToList')}</span>
              </Button>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

export default NewsDetailPage;
