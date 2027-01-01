import { OFFICIAL_CONTACT } from '@/data/contactInfo';
import { useTranslation } from 'react-i18next';
import styles from './FloatingWhatsApp.module.css';

function FloatingWhatsApp() {
  const { i18n } = useTranslation();
  const isEn = i18n.language?.startsWith('en');
  const label = isEn
    ? 'Chat with I Lead Foundation on WhatsApp (085603088178)'
    : 'Hubungi I Lead Foundation melalui WhatsApp (085603088178)';

  return (
    <a
      href={OFFICIAL_CONTACT.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.floatingBtn}
      aria-label={label}
      title={`WhatsApp: ${OFFICIAL_CONTACT.whatsappDisplay}`}
    >
      <img
        src={OFFICIAL_CONTACT.waLogo}
        alt="WhatsApp"
        className={styles.waLogo}
      />
    </a>
  );
}

export default FloatingWhatsApp;
