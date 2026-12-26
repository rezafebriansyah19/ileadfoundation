import { useTranslation } from 'react-i18next';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import styles from './PageStub.module.css';

function PageStub({ titleKey, subtitleKey }) {
  const { t } = useTranslation();
  useDocumentTitle(titleKey);

  return (
    <section className="section">
      <div className="container">
        <div className={styles.card}>
          <span className={styles.badge}>Phase 1</span>
          <h1 className={styles.title}>{t(titleKey)}</h1>
          <p className={styles.subtitle}>
            {subtitleKey ? t(subtitleKey) : t('pages.placeholderDescription')}
          </p>
        </div>
      </div>
    </section>
  );
}

export default PageStub;
