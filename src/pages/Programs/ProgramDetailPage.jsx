import { useParams } from 'react-router-dom';
import { ArrowLeft, Handshake } from 'lucide-react';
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
import styles from './ProgramDetailPage.module.css';

function ProgramDetailPage() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const { pick } = useLocalizedValue();
  useDocumentTitle('pages.programDetail.title');

  const { data: program, loading } = useFoundationData(
    () => foundationService.getProgramBySlug(slug),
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

  if (!program) {
    return (
      <section className="section">
        <div className="container">
          <EmptyState description={t('pages.programDetail.notFound')} />
          <div style={{ marginTop: '1.5rem' }}>
            <Button to={ROUTES.PROGRAMS} variant="outline">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>{t('actions.backToList')}</span>
            </Button>
          </div>
        </div>
      </section>
    );
  }

  const objectives = pick(program.objectives);

  return (
    <div>
      <PageHero
        eyebrow={pick(program.category)}
        title={pick(program.title)}
        subtitle={pick(program.summary)}
        breadcrumbItems={[
          { label: t('nav.programs'), to: ROUTES.PROGRAMS },
          { label: pick(program.title) },
        ]}
        backgroundImage={program.image}
      />

      <section className="section">
        <div className="container">
          <div className={styles.detailLayout}>
            <div>
              <div className={styles.coverWrap}>
                <img
                  src={program.image}
                  alt={pick(program.title)}
                  className={styles.coverImg}
                />
              </div>

              <h2 className={styles.sectionHeading}>
                {t('pages.programDetail.overviewTitle')}
              </h2>
              <p className={styles.prose}>{pick(program.description)}</p>

              {Array.isArray(objectives) && (
                <div>
                  <h2 className={styles.sectionHeading}>
                    {t('pages.programDetail.objectives')}
                  </h2>
                  <div className={styles.objectivesGrid}>
                    {objectives.map((obj, idx) => (
                      <div key={obj} className={styles.objectiveCard}>
                        <span className={styles.objNumber}>
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className={styles.objText}>{obj}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className={styles.partnerCallout}>
                <div className={styles.calloutIcon}>
                  <Handshake size={20} aria-hidden="true" />
                </div>
                <div>
                  <h3 className={styles.calloutTitle}>
                    {t('pages.programDetail.partnerCalloutTitle')}
                  </h3>
                  <p className={styles.calloutDesc}>
                    {t('pages.programDetail.partnerCalloutDesc')}
                  </p>
                </div>
              </div>
            </div>

            <aside className={styles.sidebar}>
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>
                  {t('pages.programDetail.category')}
                </span>
                <span className={styles.metaValue}>{pick(program.category)}</span>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>
                  {t('pages.programDetail.status')}
                </span>
                <span className={styles.metaValue}>{pick(program.statusLabel)}</span>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>
                  {t('pages.programDetail.duration')}
                </span>
                <span className={styles.metaValue}>{pick(program.duration)}</span>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>
                  {t('pages.programDetail.location')}
                </span>
                <span className={styles.metaValue}>{pick(program.location)}</span>
              </div>

              <Button to={ROUTES.PARTNERSHIP} variant="primary" size="md">
                {t('pages.programDetail.sponsorCta')}
              </Button>
              <Button to={ROUTES.VOLUNTEER} variant="secondary" size="md">
                {t('actions.joinVolunteer')}
              </Button>
              <Button to={ROUTES.PROGRAMS} variant="ghost" size="sm">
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

export default ProgramDetailPage;
