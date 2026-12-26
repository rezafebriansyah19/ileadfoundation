import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Eye,
  FileCheck2,
  FileText,
  ShieldCheck,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHero from '@/components/sections/PageHero';
import SectionHeader from '@/components/common/SectionHeader';
import Button from '@/components/common/Button';
import Modal from '@/components/common/Modal';
import LoadingState from '@/components/common/LoadingState';
import CTASection from '@/components/sections/CTASection';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import useFoundationData from '@/hooks/useFoundationData';
import useLocalizedValue from '@/hooks/useLocalizedValue';
import { foundationService } from '@/services/foundationService';
import heroTransparencyImg from '@/assets/5.jpeg';
import { ROUTES } from '@/utils/constants';
import shared from '@/styles/sharedPages.module.css';
import styles from './TransparencyPage.module.css';

const PILLAR_ICONS = [Eye, ShieldCheck, FileCheck2, BarChart3];

function TransparencyPage() {
  const { t } = useTranslation();
  const { pick } = useLocalizedValue();
  useDocumentTitle('pages.transparency.title');

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeReport, setActiveReport] = useState(null);

  const { data: reports, loading } = useFoundationData(
    foundationService.getTransparencyReports,
    []
  );

  const pillars = t('pages.transparency.pillars', { returnObjects: true }) || [];

  const categories = useMemo(() => {
    if (!reports) return [];
    const seen = new Set();
    const list = [];
    reports.forEach((r) => {
      const cat = pick(r.category);
      if (!seen.has(cat)) {
        seen.add(cat);
        list.push(cat);
      }
    });
    return list;
  }, [reports, pick]);

  const filteredReports = useMemo(() => {
    if (!reports) return [];
    if (selectedCategory === 'all') return reports;
    return reports.filter((r) => pick(r.category) === selectedCategory);
  }, [reports, selectedCategory, pick]);

  return (
    <div>
      <PageHero
        eyebrow={t('nav.transparency')}
        title={t('pages.transparency.title')}
        subtitle={t('pages.transparency.subtitle')}
        breadcrumbItems={[{ label: t('nav.transparency') }]}
        backgroundImage={heroTransparencyImg}
      />

      {/* 4 Accountability Pillars */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow={t('pages.transparency.pillarsEyebrow')}
            title={t('pages.transparency.pillarsTitle')}
            align="center"
          />

          <div className={styles.pillarsGrid}>
            {Array.isArray(pillars) &&
              pillars.map((pillar, idx) => {
                const IconComp = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <article key={pillar.title} className={styles.pillarCard}>
                    <div className={styles.pillarIcon}>
                      <IconComp size={22} aria-hidden="true" />
                    </div>
                    <h2 className={styles.pillarTitle}>{pillar.title}</h2>
                    <p className={styles.pillarDesc}>{pillar.desc}</p>
                  </article>
                );
              })}
          </div>
        </div>
      </section>

      {/* Public Documents & Reports Repository */}
      <section className={`section ${styles.graySection}`}>
        <div className="container">
          <SectionHeader
            eyebrow={t('pages.transparency.docsEyebrow')}
            title={t('pages.transparency.docsTitle')}
            subtitle={t('pages.transparency.docsSubtitle')}
          />

          <div className={shared.filterBar}>
            <div className={shared.filterPills}>
              <button
                type="button"
                className={`${shared.pill} ${selectedCategory === 'all' ? shared.pillActive : ''}`}
                onClick={() => setSelectedCategory('all')}
              >
                {t('pages.transparency.allDocs')}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`${shared.pill} ${selectedCategory === cat ? shared.pillActive : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <LoadingState />
          ) : (
            <div className={styles.reportsGrid}>
              {filteredReports.map((report) => (
                <article key={report.id} className={styles.reportCard}>
                  <div className={styles.reportTop}>
                    <div className={styles.reportIcon}>
                      <FileText size={22} aria-hidden="true" />
                    </div>
                    <span className={styles.statusBadge}>
                      {pick(report.status)}
                    </span>
                  </div>
                  <p className={styles.reportMeta}>
                    {pick(report.category)} · {report.year}
                  </p>
                  <h3 className={styles.reportTitle}>{pick(report.title)}</h3>
                  <p className={styles.reportSummary}>{pick(report.summary)}</p>
                  <div className={styles.reportActions}>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => setActiveReport(report)}
                    >
                      <span>{t('pages.transparency.viewBrief')}</span>
                    </Button>
                    <Button to={ROUTES.CONTACT} variant="outline" size="sm">
                      {t('pages.transparency.requestCopy')}
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Partner Due Diligence CTA */}
      <CTASection
        variant="navy"
        eyebrow={t('pages.transparency.dueDiligenceEyebrow')}
        title={t('pages.transparency.dueDiligenceTitle')}
        description={t('pages.transparency.dueDiligenceDesc')}
        primaryAction={{
          label: t('pages.transparency.requestCopy'),
          to: ROUTES.CONTACT,
        }}
        secondaryAction={{
          label: t('home.partnershipCta.button'),
          to: ROUTES.PARTNERSHIP,
        }}
      />

      <Modal
        isOpen={Boolean(activeReport)}
        onClose={() => setActiveReport(null)}
        title={activeReport ? pick(activeReport.title) : ''}
      >
        {activeReport && (
          <div className={styles.modalBody}>
            <div className={styles.modalMeta}>
              <span>{pick(activeReport.category)}</span>
              <span>
                {t('pages.transparency.yearLabel')}: {activeReport.year}
              </span>
              <span>
                {t('pages.transparency.statusLabel')}: {pick(activeReport.status)}
              </span>
            </div>
            <p className={styles.modalText}>{pick(activeReport.summary)}</p>
            <div className={styles.modalActions}>
              <Button to={ROUTES.CONTACT} variant="primary" size="md">
                <span>{t('pages.transparency.requestCopy')}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default TransparencyPage;
