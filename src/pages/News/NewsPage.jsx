import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHero from '@/components/sections/PageHero';
import SectionHeader from '@/components/common/SectionHeader';
import Button from '@/components/common/Button';
import NewsCard from '@/components/cards/NewsCard';
import EventCard from '@/components/cards/EventCard';
import LoadingState from '@/components/common/LoadingState';
import EmptyState from '@/components/common/EmptyState';
import CTASection from '@/components/sections/CTASection';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import useFoundationData from '@/hooks/useFoundationData';
import useLocalizedValue from '@/hooks/useLocalizedValue';
import { foundationService } from '@/services/foundationService';
import heroNewsImg from '@/assets/5.jpeg';
import { ROUTES } from '@/utils/constants';
import shared from '@/styles/sharedPages.module.css';
import styles from './NewsPage.module.css';

function NewsPage() {
  const { t } = useTranslation();
  const { pick } = useLocalizedValue();
  useDocumentTitle('pages.news.title');

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { data: articles, loading } = useFoundationData(
    foundationService.getNews,
    []
  );
  const { data: events } = useFoundationData(foundationService.getEvents, []);

  const featuredArticle = useMemo(
    () => articles?.find((a) => a.isFeatured) || articles?.[0] || null,
    [articles]
  );

  const categories = useMemo(() => {
    if (!articles) return [];
    const seen = new Map();
    articles.forEach((a) => {
      if (!seen.has(a.categoryKey)) {
        seen.set(a.categoryKey, pick(a.category));
      }
    });
    return Array.from(seen.entries()).map(([id, label]) => ({ id, label }));
  }, [articles, pick]);

  const filteredArticles = useMemo(() => {
    if (!articles) return [];
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((a) => {
      const matchesCat =
        selectedCategory === 'all' || a.categoryKey === selectedCategory;
      const matchesSearch =
        !q ||
        pick(a.title).toLowerCase().includes(q) ||
        pick(a.excerpt).toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [articles, selectedCategory, searchQuery, pick]);

  return (
    <div>
      <PageHero
        eyebrow={t('home.news.eyebrow')}
        title={t('pages.news.title')}
        subtitle={t('pages.news.subtitle')}
        breadcrumbItems={[{ label: t('nav.news') }]}
        backgroundImage={heroNewsImg}
      />

      <section className="section">
        <div className="container">
          <div className={styles.tabBar} role="navigation" aria-label={t('nav.news')}>
            <Link to={ROUTES.NEWS} className={`${styles.tabLink} ${styles.tabActive}`}>
              {t('pages.news.tabNews')}
            </Link>
            <Link to={ROUTES.EVENTS} className={styles.tabLink}>
              {t('pages.news.tabEvents')}
            </Link>
          </div>

          {featuredArticle && (
            <article className={styles.featuredCard}>
              <div className={styles.featuredMedia}>
                <img
                  src={featuredArticle.image}
                  alt={pick(featuredArticle.title)}
                  className={styles.featuredImg}
                />
                <span className={styles.featuredBadge}>
                  {t('pages.news.featuredBadge')}
                </span>
              </div>
              <div className={styles.featuredBody}>
                <div className={styles.featuredMeta}>
                  <span className={styles.featuredCategory}>
                    {pick(featuredArticle.category)}
                  </span>
                  <span className={styles.metaItem}>
                    <Calendar size={14} aria-hidden="true" />
                    {featuredArticle.date}
                  </span>
                  <span className={styles.metaItem}>
                    <User size={14} aria-hidden="true" />
                    {pick(featuredArticle.author)}
                  </span>
                </div>
                <h2 className={styles.featuredTitle}>
                  {pick(featuredArticle.title)}
                </h2>
                <p className={styles.featuredExcerpt}>
                  {pick(featuredArticle.excerpt)}
                </p>
                <div>
                  <Button to={`/news/${featuredArticle.slug}`} variant="primary" size="md">
                    <span>{t('actions.learnMore')}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </article>
          )}

          <div className={shared.filterBar}>
            <div className={shared.filterPills}>
              <button
                type="button"
                className={`${shared.pill} ${selectedCategory === 'all' ? shared.pillActive : ''}`}
                onClick={() => setSelectedCategory('all')}
              >
                {t('actions.allCategories')}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`${shared.pill} ${selectedCategory === cat.id ? shared.pillActive : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <input
              type="search"
              className={shared.searchInput}
              placeholder={t('actions.searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={t('actions.searchPlaceholder')}
            />
          </div>

          {loading ? (
            <LoadingState />
          ) : filteredArticles.length === 0 ? (
            <EmptyState />
          ) : (
            <div className={shared.gridThree}>
              {filteredArticles.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Upcoming Forums & Events Strip */}
      {events && events.length > 0 && (
        <section className={`section ${styles.eventsBand}`}>
          <div className="container">
            <div className={styles.sectionTopRow}>
              <SectionHeader
                eyebrow={t('home.events.eyebrow')}
                title={t('pages.news.upcomingEventsTitle')}
                subtitle={t('pages.news.upcomingEventsSubtitle')}
              />
              <Button to={ROUTES.EVENTS} variant="outline" size="md">
                {t('actions.viewAll')}
              </Button>
            </div>
            <div className={shared.gridThree}>
              {events.slice(0, 3).map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        variant="navy"
        title={t('home.partnershipCta.title')}
        description={t('home.partnershipCta.description')}
        primaryAction={{ label: t('home.partnershipCta.button'), to: ROUTES.PARTNERSHIP }}
        secondaryAction={{ label: t('actions.contactUs'), to: ROUTES.CONTACT }}
      />
    </div>
  );
}

export default NewsPage;
