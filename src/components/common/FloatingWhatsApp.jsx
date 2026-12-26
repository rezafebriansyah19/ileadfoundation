import { MessageCircle } from 'lucide-react';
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
      href="https://wa.me/6285603088178"
      target="_blank"
      rel="noopener noreferrer"
      className={styles.floatingBtn}
      aria-label={label}
      title="WhatsApp: 085603088178"
    >
      <MessageCircle size={26} aria-hidden="true" />
    </a>
  );
}

export default FloatingWhatsApp;
