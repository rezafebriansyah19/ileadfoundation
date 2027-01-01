import {
  ArrowRight,
  Briefcase,
  Clock,
  ExternalLink,
  Landmark,
  MapPin,
  Users,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHero from '@/components/sections/PageHero';
import SectionHeader from '@/components/common/SectionHeader';
import InquiryForm from '@/components/forms/InquiryForm';
import CTASection from '@/components/sections/CTASection';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import { OFFICIAL_CONTACT, SOCIAL_LINKS } from '@/data/contactInfo';
import heroContactImg from '@/assets/5.jpeg';
import { ROUTES } from '@/utils/constants';
import styles from './ContactPage.module.css';

const DESK_ICONS = [Briefcase, Landmark, Users];

const CONTACT_FIELDS = [
  { name: 'fullName', labelKey: 'forms.fields.fullName', type: 'text', required: true },
  { name: 'email', labelKey: 'forms.fields.email', type: 'email', required: true },
  { name: 'subject', labelKey: 'forms.fields.subject', type: 'text', required: true },
  { name: 'message', labelKey: 'forms.fields.message', type: 'textarea', required: true },
];

function ContactPage() {
  const { t } = useTranslation();
  useDocumentTitle('pages.contact.title');

  const deskItems = t('pages.contact.deskItems', { returnObjects: true }) || [];
  const socialChannels = SOCIAL_LINKS.filter(
    (s) => s.id === 'instagram' || s.id === 'tiktok'
  );

  return (
    <div>
      <PageHero
        eyebrow={t('nav.contact')}
        title={t('pages.contact.title')}
        subtitle={t('pages.contact.subtitle')}
        breadcrumbItems={[{ label: t('nav.contact') }]}
        backgroundImage={heroContactImg}
      />

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow={t('pages.contact.channelsEyebrow')}
            title={t('pages.contact.channelsTitle')}
            align="center"
          />

          {/* 3-Card Official Channels (Email, WhatsApp, Google Maps Address) */}
          <div className={styles.channelsGrid}>
            <article className={styles.channelCard}>
              <div className={styles.channelIcon}>
                <img
                  src={OFFICIAL_CONTACT.emailLogo}
                  alt="Email"
                  className={styles.channelLogo}
                />
              </div>
              <span className={styles.channelLabel}>
                {t('pages.contact.emailLabel')}
              </span>
              <p className={styles.channelValue}>{OFFICIAL_CONTACT.email}</p>
              <a href={OFFICIAL_CONTACT.emailHref} className={styles.channelAction}>
                <span>{t('pages.contact.emailAction')}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </article>

            <article className={styles.channelCard}>
              <div className={styles.channelIcon}>
                <img
                  src={OFFICIAL_CONTACT.waLogo}
                  alt="WhatsApp"
                  className={styles.channelLogo}
                />
              </div>
              <span className={styles.channelLabel}>
                {t('pages.contact.whatsappLabel')}
              </span>
              <p className={styles.channelValue}>
                {OFFICIAL_CONTACT.whatsappDisplay}
              </p>
              <a
                href={OFFICIAL_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channelAction}
              >
                <span>{t('pages.contact.whatsappAction')}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </article>

            <article className={styles.channelCard}>
              <div className={styles.channelIcon}>
                <MapPin size={22} aria-hidden="true" />
              </div>
              <span className={styles.channelLabel}>
                {t('pages.contact.addressLabel')} & {t('pages.contact.hoursLabel')}
              </span>
              <p className={styles.channelValue}>
                {t('pages.contact.addressValue')}
              </p>
              <p className={styles.channelSub}>
                <Clock
                  size={14}
                  style={{ display: 'inline', marginRight: 6 }}
                  aria-hidden="true"
                />
                {t('pages.contact.hoursValue')}
              </p>
              <a
                href={OFFICIAL_CONTACT.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channelAction}
              >
                <span>{t('pages.contact.mapsAction')}</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </article>
          </div>

          {/* Official Social Media (Instagram & TikTok) */}
          <div className={styles.socialStrip}>
            {socialChannels.map((soc) => (
              <a
                key={soc.id}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialCard}
              >
                <div className={styles.socialLeft}>
                  <div className={styles.socialLogoBox}>
                    <img
                      src={soc.logo}
                      alt={soc.name}
                      className={styles.socialLogo}
                    />
                  </div>
                  <div>
                    <p className={styles.socialName}>{soc.name}</p>
                    <p className={styles.socialHandle}>{soc.handle}</p>
                  </div>
                </div>
                <ExternalLink
                  size={18}
                  className={styles.socialArrow}
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>

          {/* 2-Column Institutional Desk + Message Form */}
          <div className={styles.mainGrid}>
            <div className={styles.deskCard}>
              <span className={styles.deskEyebrow}>
                {t('pages.contact.deskEyebrow')}
              </span>
              <h2 className={styles.deskTitle}>{t('pages.contact.deskTitle')}</h2>
              <p className={styles.deskSubtitle}>
                {t('pages.contact.deskSubtitle')}
              </p>

              <div className={styles.deskList}>
                {Array.isArray(deskItems) &&
                  deskItems.map((item, idx) => {
                    const IconComp = DESK_ICONS[idx % DESK_ICONS.length];
                    return (
                      <div key={item.title} className={styles.deskItem}>
                        <IconComp
                          size={18}
                          className={styles.deskIcon}
                          aria-hidden="true"
                        />
                        <div>
                          <h3 className={styles.deskItemTitle}>{item.title}</h3>
                          <p className={styles.deskItemDesc}>{item.desc}</p>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            <InquiryForm
              title={t('pages.contact.formTitle')}
              fields={CONTACT_FIELDS}
            />
          </div>
        </div>
      </section>

      <CTASection
        variant="navy"
        title={t('home.partnershipCta.title')}
        description={t('home.partnershipCta.description')}
        primaryAction={{
          label: t('home.partnershipCta.button'),
          to: ROUTES.PARTNERSHIP,
        }}
        secondaryAction={{
          label: t('actions.explorePrograms'),
          to: ROUTES.PROGRAMS,
        }}
      />
    </div>
  );
}

export default ContactPage;
