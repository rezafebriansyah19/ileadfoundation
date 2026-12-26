import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Calendar,
  Clock,
  Handshake,
  MapPin,
  Presentation,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHero from '@/components/sections/PageHero';
import SectionHeader from '@/components/common/SectionHeader';
import Button from '@/components/common/Button';
import EventCard from '@/components/cards/EventCard';
import LoadingState from '@/components/common/LoadingState';
import CTASection from '@/components/sections/CTASection';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import useFoundationData from '@/hooks/useFoundationData';
import useLocalizedValue from '@/hooks/useLocalizedValue';
import { foundationService } from '@/services/foundationService';
import heroEventsImg from '@/assets/1.jpeg';
import { ROUTES } from '@/utils/constants';
import shared from '@/styles/sharedPages.module.css';
import newsStyles from '@/pages/News/NewsPage.module.css';
import styles from './EventsPage.module.css';

const PARTNER_ICONS = [Handshake, Award, Presentation];

function EventsPage() {
  const { t } = useTranslation();
  const { pick } = useLocalizedValue();
  useDocumentTitle('pages.events.title');

  const { data: events, loading } = useFoundationData(
    foundationService.getEvents,
    []
  );

  const featuredEvent = events?.[0] || null;
  const partnerModels =
    t('pages.events.partnerModels', { returnObjects: true }) || [];

  return (
    <div>
      <PageHero
        eyebrow={t('home.events.eyebrow')}
        title={t('pages.events.title')}
        subtitle={t('pages.events.subtitle')}
        breadcrumbItems={[{ label: t('nav.events') }]}
        backgroundImage={heroEventsImg}
      />

      <section className="section">
        <div className="container">
          <div className={newsStyles.tabBar} role="navigation" aria-label={t('nav.events')}>
            <Link to={ROUTES.NEWS} className={newsStyles.tabLink}>
              {t('pages.news.tabNews')}
            </Link>
            <Link to={ROUTES.EVENTS} className={`${newsStyles.tabLink} ${newsStyles.tabActive}`}>
              {t('pages.news.tabEvents')}
            </Link>
          </div>

          {featuredEvent && (
            <article className={styles.featuredForum}>
              <div className={styles.forumMedia}>
                <img
                  src={featuredEvent.image}
                  alt={pick(featuredEvent.title)}
                  className={styles.forumImg}
                />
                <span className={styles.forumBadge}>
                  {t('pages.events.featuredBadge')}
                </span>
              </div>
              <div className={styles.forumBody}>
                <div className={styles.forumMeta}>
                  <span className={styles.metaItem}>
                    <Calendar size={14} color="var(--color-primary-light)" aria-hidden="true" />
                    {featuredEvent.date}
                  </span>
                  <span className={styles.metaItem}>
                    <Clock size={14} color="var(--color-primary-light)" aria-hidden="true" />
                    {featuredEvent.time}
                  </span>
                  <span className={styles.metaItem}>
                    <MapPin size={14} color="var(--color-primary-light)" aria-hidden="true" />
                    {pick(featuredEvent.location)}
                  </span>
                </div>
                <h2 className={styles.forumTitle}>
                  {pick(featuredEvent.title)}
                </h2>
                <p className={styles.forumSummary}>
                  {pick(featuredEvent.summary)}
                </p>
                <div className={styles.forumActions}>
                  <Button to={`/events/${featuredEvent.slug}`} variant="primary" size="md">
                    <span>{t('actions.viewDetails')}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Button>
                  <Button to={ROUTES.PARTNERSHIP} variant="outline" size="md">
                    {t('pages.events.cohostCta')}
                  </Button>
                </div>
              </div>
            </article>
          )}

          {loading ? (
            <LoadingState />
          ) : (
            <div className={shared.gridThree}>
              {events?.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Forum Sponsorship & Co-Hosting Band */}
      <section className={`section ${styles.partnerBand}`}>
        <div className="container">
          <SectionHeader
            eyebrow={t('pages.events.partnerBandEyebrow')}
            title={t('pages.events.partnerBandTitle')}
            subtitle={t('pages.events.partnerBandSubtitle')}
            align="center"
            light
          />
          <div className={styles.partnerGrid}>
            {Array.isArray(partnerModels) &&
              partnerModels.map((model, idx) => {
                const IconComp = PARTNER_ICONS[idx % PARTNER_ICONS.length];
                return (
                  <article key={model.title} className={styles.partnerCard}>
                    <div className={styles.partnerIcon}>
                      <IconComp size={20} aria-hidden="true" />
                    </div>
                    <h3 className={styles.partnerTitle}>{model.title}</h3>
                    <p className={styles.partnerDesc}>{model.desc}</p>
                  </article>
                );
              })}
          </div>
        </div>
      </section>

      <CTASection
        variant="light"
        title={t('home.partnershipCta.title')}
        description={t('home.partnershipCta.description')}
        primaryAction={{ label: t('home.partnershipCta.button'), to: ROUTES.PARTNERSHIP }}
        secondaryAction={{ label: t('actions.contactUs'), to: ROUTES.CONTACT }}
      />
    </div>
  );
}

export default EventsPage;
