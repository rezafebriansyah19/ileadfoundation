import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Clock,
  Globe2,
  Handshake,
  MapPin,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHero from '@/components/sections/PageHero';
import SectionHeader from '@/components/common/SectionHeader';
import Button from '@/components/common/Button';
import ProgramCard from '@/components/cards/ProgramCard';
import LoadingState from '@/components/common/LoadingState';
import EmptyState from '@/components/common/EmptyState';
import CTASection from '@/components/sections/CTASection';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import useFoundationData from '@/hooks/useFoundationData';
import useLocalizedValue from '@/hooks/useLocalizedValue';
import { foundationService } from '@/services/foundationService';
import heroProgramsImg from '@/assets/8.jpeg';
import { ROUTES } from '@/utils/constants';
import shared from '@/styles/sharedPages.module.css';
import styles from './ProgramsPage.module.css';

const PARTNER_ICONS = [Handshake, Award, Globe2];

function ProgramsPage() {
  const { t } = useTranslation();
  const { pick } = useLocalizedValue();
  useDocumentTitle('pages.programs.title');

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { data: programs, loading } = useFoundationData(
    foundationService.getPrograms,
    []
  );

  const flagship = programs?.[0] || null;

  const categories = useMemo(() => {
    if (!programs) return [];
    const seen = new Map();
    programs.forEach((p) => {
      if (!seen.has(p.categoryId)) {
        seen.set(p.categoryId, pick(p.category));
      }
    });
    return Array.from(seen.entries()).map(([id, label]) => ({ id, label }));
  }, [programs, pick]);

  const filteredPrograms = useMemo(() => {
    if (!programs) return [];
    const q = searchQuery.trim().toLowerCase();
    return programs.filter((p) => {
      const matchesCat =
        selectedCategory === 'all' || p.categoryId === selectedCategory;
      const matchesSearch =
        !q ||
        pick(p.title).toLowerCase().includes(q) ||
        pick(p.summary).toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [programs, selectedCategory, searchQuery, pick]);

  const partnerModels =
    t('pages.programs.partnerModels', { returnObjects: true }) || [];

  return (
    <div>
      <PageHero
        eyebrow={t('home.programs.eyebrow')}
        title={t('pages.programs.title')}
        subtitle={t('pages.programs.subtitle')}
        breadcrumbItems={[{ label: t('nav.programs') }]}
        backgroundImage={heroProgramsImg}
      />

      <section className="section">
        <div className="container">
          {/* Flagship Program Spotlight */}
          {flagship && (
            <article className={styles.flagshipCard}>
              <div className={styles.flagshipMedia}>
                <img
                  src={flagship.image}
                  alt={pick(flagship.title)}
                  className={styles.flagshipImg}
                />
                <span className={styles.flagshipBadge}>
                  {t('pages.programs.flagshipBadge')}
                </span>
              </div>
              <div className={styles.flagshipBody}>
                <span className={styles.flagshipCategory}>
                  {pick(flagship.category)}
                </span>
                <h2 className={styles.flagshipTitle}>{pick(flagship.title)}</h2>
                <p className={styles.flagshipSummary}>{pick(flagship.summary)}</p>
                <div className={styles.flagshipMeta}>
                  <span className={styles.metaItem}>
                    <Clock size={15} color="var(--color-primary-light)" aria-hidden="true" />
                    {pick(flagship.duration)}
                  </span>
                  <span className={styles.metaItem}>
                    <MapPin size={15} color="var(--color-primary-light)" aria-hidden="true" />
                    {pick(flagship.location)}
                  </span>
                </div>
                <div className={styles.flagshipActions}>
                  <Button to={`/programs/${flagship.slug}`} variant="primary" size="md">
                    <span>{t('actions.viewDetails')}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Button>
                  <Button to={ROUTES.PARTNERSHIP} variant="outline" size="md">
                    {t('pages.programDetail.sponsorCta')}
                  </Button>
                </div>
              </div>
            </article>
          )}

          {/* Category Filter + Search */}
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
              placeholder={t('pages.programs.searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={t('pages.programs.searchPlaceholder')}
            />
          </div>

          {loading ? (
            <LoadingState />
          ) : filteredPrograms.length === 0 ? (
            <EmptyState />
          ) : (
            <div className={shared.gridThree}>
              {filteredPrograms.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Institutional Sponsorship & Co-Funding Band */}
      <section className={`section ${styles.partnerBand}`}>
        <div className="container">
          <SectionHeader
            eyebrow={t('pages.programs.partnerBandEyebrow')}
            title={t('pages.programs.partnerBandTitle')}
            subtitle={t('pages.programs.partnerBandSubtitle')}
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

export default ProgramsPage;
