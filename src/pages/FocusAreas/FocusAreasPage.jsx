import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Cpu,
  GraduationCap,
  HeartHandshake,
  TrendingUp,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHero from '@/components/sections/PageHero';
import SectionHeader from '@/components/common/SectionHeader';
import Button from '@/components/common/Button';
import LoadingState from '@/components/common/LoadingState';
import CTASection from '@/components/sections/CTASection';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import useFoundationData from '@/hooks/useFoundationData';
import useLocalizedValue from '@/hooks/useLocalizedValue';
import { foundationService } from '@/services/foundationService';
import heroFocusImg from '@/assets/4.jpeg';
import { ROUTES } from '@/utils/constants';
import styles from './FocusAreasPage.module.css';

const ICON_MAP = {
  GraduationCap,
  Compass,
  HeartHandshake,
  Building2,
  TrendingUp,
  Cpu,
};

function FocusAreasPage() {
  const { t } = useTranslation();
  const { pick } = useLocalizedValue();
  useDocumentTitle('pages.focusAreas.title');

  const [selectedId, setSelectedId] = useState('all');
  const { data: focusAreas, loading } = useFoundationData(
    foundationService.getFocusAreas,
    []
  );

  const visibleAreas = useMemo(() => {
    if (!focusAreas) return [];
    if (selectedId === 'all') return focusAreas;
    return focusAreas.filter((area) => area.id === selectedId);
  }, [focusAreas, selectedId]);

  const methodologySteps =
    t('pages.focusAreas.methodologySteps', { returnObjects: true }) || [];

  return (
    <div>
      <PageHero
        eyebrow={t('home.focusAreas.eyebrow')}
        title={t('pages.focusAreas.title')}
        subtitle={t('pages.focusAreas.subtitle')}
        breadcrumbItems={[{ label: t('nav.focusAreas') }]}
        backgroundImage={heroFocusImg}
      />

      <section className="section">
        <div className="container">
          {focusAreas && (
            <div className={styles.filterBar} role="group" aria-label={t('pages.focusAreas.title')}>
              <button
                type="button"
                className={`${styles.filterPill} ${selectedId === 'all' ? styles.filterPillActive : ''}`}
                onClick={() => setSelectedId('all')}
              >
                {t('pages.focusAreas.allPillars')}
              </button>
              {focusAreas.map((area) => (
                <button
                  key={area.id}
                  type="button"
                  className={`${styles.filterPill} ${selectedId === area.id ? styles.filterPillActive : ''}`}
                  onClick={() => setSelectedId(area.id)}
                >
                  {pick(area.title)}
                </button>
              ))}
            </div>
          )}

          {loading ? (
            <LoadingState />
          ) : (
            <div className={styles.spotlights}>
              {visibleAreas.map((area, index) => {
                const IconComponent = ICON_MAP[area.iconName] || Compass;
                const highlights = pick(area.highlights);
                const pillarNum = String(
                  (focusAreas?.findIndex((a) => a.id === area.id) ?? index) + 1
                ).padStart(2, '0');

                return (
                  <article
                    key={area.id}
                    className={`${styles.spotlightCard} ${
                      index % 2 === 1 ? styles.spotlightReverse : ''
                    }`}
                  >
                    <div className={styles.mediaCol}>
                      <img
                        src={area.image}
                        alt={pick(area.title)}
                        className={styles.mediaImg}
                        loading="lazy"
                      />
                      <span className={styles.pillarNumber}>PILAR {pillarNum}</span>
                    </div>

                    <div className={styles.contentCol}>
                      <div className={styles.headerRow}>
                        <div className={styles.iconBox}>
                          <IconComponent size={22} aria-hidden="true" />
                        </div>
                        <h2 className={styles.title}>{pick(area.title)}</h2>
                      </div>

                      <p className={styles.description}>{pick(area.description)}</p>

                      {Array.isArray(highlights) && (
                        <>
                          <p className={styles.scopeLabel}>
                            {t('pages.focusAreas.highlightsLabel')}
                          </p>
                          <ul className={styles.highlights}>
                            {highlights.map((item) => (
                              <li key={item} className={styles.highlightItem}>
                                <CheckCircle2
                                  size={16}
                                  className={styles.checkIcon}
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}

                      <div className={styles.actions}>
                        <Button to={ROUTES.PARTNERSHIP} variant="primary" size="sm">
                          <span>{t('pages.focusAreas.proposeCollaboration')}</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </Button>
                        <Button to={ROUTES.PROGRAMS} variant="outline" size="sm">
                          {t('actions.explorePrograms')}
                        </Button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Institutional Delivery Methodology */}
      <section className={`section ${styles.methodologySection}`}>
        <div className="container">
          <SectionHeader
            eyebrow={t('pages.focusAreas.methodologyEyebrow')}
            title={t('pages.focusAreas.methodologyTitle')}
            subtitle={t('pages.focusAreas.methodologySubtitle')}
            align="center"
            light
          />
          <div className={styles.methodologyGrid}>
            {Array.isArray(methodologySteps) &&
              methodologySteps.map((item) => (
                <article key={item.step} className={styles.methodCard}>
                  <span className={styles.stepBadge}>{item.step}</span>
                  <h3 className={styles.methodTitle}>{item.title}</h3>
                  <p className={styles.methodDesc}>{item.desc}</p>
                </article>
              ))}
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

export default FocusAreasPage;
