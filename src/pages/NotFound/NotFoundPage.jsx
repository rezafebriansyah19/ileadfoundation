import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import { ROUTES } from '@/utils/constants';
import styles from './NotFoundPage.module.css';

function NotFoundPage() {
  const { t } = useTranslation();
  useDocumentTitle('pages.notFound.title');

  return (
    <section className="section">
      <div className={`container ${styles.wrapper}`}>
        <p className={styles.code}>404</p>
        <h1 className={styles.title}>{t('pages.notFound.title')}</h1>
        <p className={styles.description}>{t('pages.notFound.description')}</p>
        <Link to={ROUTES.HOME} className={styles.button}>
          {t('pages.notFound.backHome')}
        </Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
