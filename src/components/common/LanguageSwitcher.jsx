import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '@/utils/constants';
import styles from './LanguageSwitcher.module.css';

function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'id';

  const handleLanguageChange = (code) => {
    if (code !== currentLang) {
      i18n.changeLanguage(code);
    }
  };

  return (
    <div
      className={styles.switcher}
      role="group"
      aria-label={t('actions.switchLanguage')}
    >
      <Globe size={15} className={styles.icon} aria-hidden="true" />
      {SUPPORTED_LANGUAGES.map((lang) => {
        const isActive = currentLang === lang.code;
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => handleLanguageChange(lang.code)}
            className={`${styles.button} ${isActive ? styles.active : ''}`}
            aria-pressed={isActive}
            title={lang.name}
          >
            {lang.label}
          </button>
        );
      })}
    </div>
  );
}

export default LanguageSwitcher;
