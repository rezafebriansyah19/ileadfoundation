import {
  Briefcase,
  Cpu,
  ExternalLink,
  Globe2,
  GraduationCap,
  Landmark,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHero from '@/components/sections/PageHero';
import SectionHeader from '@/components/common/SectionHeader';
import InquiryForm from '@/components/forms/InquiryForm';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import useLocalizedValue from '@/hooks/useLocalizedValue';
import { OFFICIAL_CONTACT } from '@/data/contactInfo';
import { PARTNERS_DATA } from '@/data/partners';
import heroPartnerImg from '@/assets/3.jpeg';
import styles from './PartnershipPage.module.css';

const WHY_ICONS = [ShieldCheck, TrendingUp, Globe2];
const BENEFIT_ICONS = [GraduationCap, Globe2, Briefcase, Cpu];

const PARTNERSHIP_FIELDS = [
  { name: 'fullName', labelKey: 'forms.fields.fullName', type: 'text', required: true },
  { name: 'organization', labelKey: 'forms.fields.organization', type: 'text', required: true },
  { name: 'email', labelKey: 'forms.fields.email', type: 'email', required: true },
  { name: 'phone', labelKey: 'forms.fields.phone', type: 'tel', required: true },
  {
    name: 'partnershipType',
    labelKey: 'forms.fields.partnershipType',
    type: 'select',
    required: true,
    options: [
      { value: 'program', labelKey: 'forms.options.programPartner' },
      { value: 'csr', labelKey: 'forms.options.csr' },
      { value: 'academic', labelKey: 'forms.options.academic' },
      { value: 'media', labelKey: 'forms.options.media' },
    ],
  },
  { name: 'message', labelKey: 'forms.fields.message', type: 'textarea', required: true },
];

function PartnershipPage() {
  const { t } = useTranslation();
  const { pick } = useLocalizedValue();
  useDocumentTitle('pages.partnership.title');

  const benefits = t('pages.partnership.benefits', { returnObjects: true }) || [];
  const whyItems = t('pages.partnership.whyItems', { returnObjects: true }) || [];

  return (
    <div>
      <PageHero
        eyebrow={t('home.partnershipCta.eyebrow')}
        title={t('pages.partnership.title')}
        subtitle={t('pages.partnership.subtitle')}
        breadcrumbItems={[{ label: t('nav.partnership') }]}
        backgroundImage={heroPartnerImg}
      />

      {/* Strategic Partners Showcase */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow={t('pages.partnership.partnersEyebrow')}
            title={t('pages.partnership.partnersTitle')}
            subtitle={t('pages.partnership.partnersSubtitle')}
            align="center"
          />

          <div className={styles.partnersGrid}>
            {PARTNERS_DATA.map((partner) => (
              <article key={partner.id} className={styles.partnerCard}>
                <div className={styles.logoBox}>
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className={styles.partnerLogo}
                    loading="lazy"
                  />
                </div>
                <span className={styles.partnerCategory}>
                  {pick(partner.category)}
                </span>
                <h3 className={styles.partnerName}>{partner.name}</h3>
                <a
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.visitLink}
                >
                  <span>{t('pages.partnership.visitWebsite')}</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner With I Lead Foundation */}
      <section className={`section ${styles.whySection}`}>
        <div className="container">
          <SectionHeader
            eyebrow={t('pages.partnership.whyEyebrow')}
            title={t('pages.partnership.whyTitle')}
            align="center"
            light
          />
          <div className={styles.whyGrid}>
            {Array.isArray(whyItems) &&
              whyItems.map((item, idx) => {
                const IconComp = WHY_ICONS[idx % WHY_ICONS.length];
                return (
                  <article key={item.title} className={styles.whyCard}>
                    <div className={styles.whyIcon}>
                      <IconComp size={22} aria-hidden="true" />
                    </div>
                    <h3 className={styles.whyTitle}>{item.title}</h3>
                    <p className={styles.whyDesc}>{item.desc}</p>
                  </article>
                );
              })}
          </div>
        </div>
      </section>

      {/* Collaboration Models + Proposal Form */}
      <section className="section">
        <div className={`container ${styles.collabGrid}`}>
          <div className={styles.modelsCard}>
            <h2 className={styles.modelsTitle}>
              {t('pages.partnership.benefitsTitle')}
            </h2>
            {Array.isArray(benefits) &&
              benefits.map((item, idx) => {
                const IconComp = BENEFIT_ICONS[idx % BENEFIT_ICONS.length] || Landmark;
                return (
                  <div key={item} className={styles.modelItem}>
                    <IconComp size={18} className={styles.modelIcon} aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                );
              })}

            <div className={styles.fastTrackBox}>
              <h3 className={styles.fastTrackTitle}>
                {t('pages.partnership.fastTrackTitle')}
              </h3>
              <p className={styles.fastTrackDesc}>
                {t('pages.partnership.fastTrackDesc')}
              </p>
              <div className={styles.fastTrackLinks}>
                <a
                  href={OFFICIAL_CONTACT.emailHref}
                  className={styles.fastLink}
                >
                  <img
                    src={OFFICIAL_CONTACT.emailLogo}
                    alt=""
                    style={{ width: 18, height: 18, borderRadius: 4, objectFit: 'cover' }}
                  />
                  <span>{OFFICIAL_CONTACT.email}</span>
                </a>
                <a
                  href={OFFICIAL_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.fastLink}
                >
                  <img
                    src={OFFICIAL_CONTACT.waLogo}
                    alt=""
                    style={{ width: 18, height: 18, borderRadius: 4, objectFit: 'cover' }}
                  />
                  <span>{OFFICIAL_CONTACT.whatsappDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          <InquiryForm
            title={t('pages.partnership.formTitle')}
            fields={PARTNERSHIP_FIELDS}
          />
        </div>
      </section>
    </div>
  );
}

export default PartnershipPage;
