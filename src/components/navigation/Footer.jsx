import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import logoImg from '@/assets/I Lead Foundation Logo.png';
import { OFFICIAL_CONTACT, SOCIAL_LINKS } from '@/data/contactInfo';
import Button from '@/components/common/Button';
import { ROUTES } from '@/utils/constants';
import styles from './Footer.module.css';

function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      {/* Top Institutional Collaboration Strip */}
      <div className={styles.topStrip}>
        <div className={`container ${styles.topStripInner}`}>
          <div>
            <h2 className={styles.stripTitle}>{t('layout.footerCtaTitle')}</h2>
            <p className={styles.stripDesc}>{t('layout.footerCtaDesc')}</p>
          </div>
          <div className={styles.stripActions}>
            <Button to={ROUTES.PARTNERSHIP} variant="gold" size="md">
              <span>{t('home.partnershipCta.button')}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Button to={ROUTES.CONTACT} variant="outlineLight" size="md">
              {t('actions.contactUs')}
            </Button>
          </div>
        </div>
      </div>

      {/* Main 4-Column Footer */}
      <div className={`container ${styles.inner}`}>
        <div>
          <div className={styles.brandRow}>
            <div className={styles.logoBadge}>
              <img src={logoImg} alt="I Lead Foundation" className={styles.logo} />
            </div>
            <div>
              <p className={styles.brandName}>{t('brand.name')}</p>
              <p className={styles.brandFull}>{t('brand.fullName')}</p>
            </div>
          </div>
          <p className={styles.about}>{t('layout.footerAbout')}</p>

          <div className={styles.contactPills}>
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.id}
                href={soc.href}
                target={soc.id === 'email' ? undefined : '_blank'}
                rel={soc.id === 'email' ? undefined : 'noopener noreferrer'}
                className={styles.contactPill}
                title={`${soc.name}: ${soc.handle}`}
              >
                <img src={soc.logo} alt={soc.name} className={styles.socialLogo} />
                <span>{soc.id === 'instagram' || soc.id === 'tiktok' ? soc.name : soc.handle}</span>
              </a>
            ))}
            <a
              href={OFFICIAL_CONTACT.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactPill}
            >
              <MapPin size={15} aria-hidden="true" />
              <span>Google Maps</span>
            </a>
          </div>
        </div>

        <div className={styles.linksCol}>
          <h3 className={styles.colTitle}>{t('layout.footerExplore')}</h3>
          <Link to={ROUTES.ABOUT} className={styles.link}>{t('nav.about')}</Link>
          <Link to={ROUTES.FOUNDERS} className={styles.link}>{t('nav.founders')}</Link>
          <Link to={ROUTES.TEAM} className={styles.link}>{t('nav.team')}</Link>
          <Link to={ROUTES.TRANSPARENCY} className={styles.link}>{t('nav.transparency')}</Link>
        </div>

        <div className={styles.linksCol}>
          <h3 className={styles.colTitle}>{t('layout.footerPrograms')}</h3>
          <Link to={ROUTES.FOCUS_AREAS} className={styles.link}>{t('nav.focusAreas')}</Link>
          <Link to={ROUTES.PROGRAMS} className={styles.link}>{t('nav.programs')}</Link>
          <Link to={ROUTES.NEWS} className={styles.link}>{t('nav.news')}</Link>
          <Link to={ROUTES.EVENTS} className={styles.link}>{t('nav.events')}</Link>
          <Link to={ROUTES.GALLERY} className={styles.link}>{t('nav.gallery')}</Link>
        </div>

        <div className={styles.linksCol}>
          <h3 className={styles.colTitle}>{t('layout.footerEngage')}</h3>
          <Link to={ROUTES.PARTNERSHIP} className={styles.link}>{t('nav.partnership')}</Link>
          <Link to={ROUTES.VOLUNTEER} className={styles.link}>{t('nav.volunteer')}</Link>
          <Link to={ROUTES.CONTACT} className={styles.link}>{t('nav.contact')}</Link>
          <Link to={ROUTES.PRIVACY_POLICY} className={styles.link}>{t('nav.privacy')}</Link>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={`container ${styles.bottomInner}`}>
          <p>
            &copy; {currentYear} {t('brand.name')}. {t('layout.footerRights')}
          </p>
          <p className={styles.taglineBottom}>{t('brand.fullName')}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
