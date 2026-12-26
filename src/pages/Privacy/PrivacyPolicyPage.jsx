import { useTranslation } from 'react-i18next';
import PageHero from '@/components/sections/PageHero';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import heroPrivacyImg from '@/assets/4.jpeg';
import shared from '@/styles/sharedPages.module.css';

function PrivacyPolicyPage() {
  const { t } = useTranslation();
  useDocumentTitle('pages.privacy.title');

  const sections = t('pages.privacy.sections', { returnObjects: true }) || [];

  return (
    <div>
      <PageHero
        eyebrow={t('brand.name')}
        title={t('pages.privacy.title')}
        subtitle={t('pages.privacy.subtitle')}
        breadcrumbItems={[{ label: t('nav.privacy') }]}
        backgroundImage={heroPrivacyImg}
      />

      <section className="section">
        <div className="container-narrow">
          <div className={shared.cardBox} style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            {Array.isArray(sections) &&
              sections.map((sec) => (
                <div key={sec.heading}>
                  <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: '0.5rem' }}>
                    {sec.heading}
                  </h2>
                  <p className={shared.prose}>{sec.body}</p>
                </div>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default PrivacyPolicyPage;
