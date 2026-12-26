import { useTranslation } from 'react-i18next';
import PageHero from '@/components/sections/PageHero';
import SectionHeader from '@/components/common/SectionHeader';
import FounderCard from '@/components/cards/FounderCard';
import LoadingState from '@/components/common/LoadingState';
import CTASection from '@/components/sections/CTASection';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import useFoundationData from '@/hooks/useFoundationData';
import { foundationService } from '@/services/foundationService';
import heroFoundersImg from '@/assets/7.webp';
import { ROUTES } from '@/utils/constants';
import shared from '@/styles/sharedPages.module.css';

function FoundersPage() {
  const { t } = useTranslation();
  useDocumentTitle('pages.founders.title');

  const { data: founders, loading } = useFoundationData(
    foundationService.getFounders,
    []
  );

  const mainFounder = founders?.find((f) => f.isMainFounder);
  const coFounders = founders?.filter((f) => !f.isMainFounder) || [];

  return (
    <div>
      <PageHero
        eyebrow={t('home.founders.eyebrow')}
        title={t('pages.founders.title')}
        subtitle={t('home.founders.subtitle')}
        breadcrumbItems={[{ label: t('nav.founders') }]}
        backgroundImage={heroFoundersImg}
      />

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow={t('home.founders.eyebrow')}
            title={t('home.founders.title')}
            align="center"
          />

          {loading ? (
            <LoadingState />
          ) : (
            <>
              {mainFounder && (
                <div style={{ marginBottom: '2rem' }}>
                  <FounderCard
                    founder={mainFounder}
                    prominent
                    showResponsibilities
                  />
                </div>
              )}

              <div className={shared.gridThree}>
                {coFounders.map((founder) => (
                  <FounderCard
                    key={founder.id}
                    founder={founder}
                    showResponsibilities
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <CTASection
        variant="light"
        title={t('pages.team.title')}
        description={t('pages.team.subtitle')}
        primaryAction={{ label: t('nav.team'), to: ROUTES.TEAM }}
      />
    </div>
  );
}

export default FoundersPage;
