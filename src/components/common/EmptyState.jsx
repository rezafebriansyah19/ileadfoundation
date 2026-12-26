import { Inbox } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import styles from './StateBox.module.css';

function EmptyState({ title, description }) {
  const { t } = useTranslation();

  return (
    <div className={styles.box}>
      <Inbox size={32} className={styles.icon} aria-hidden="true" />
      <h3 className={styles.title}>{title || t('states.emptyTitle')}</h3>
      <p className={styles.text}>{description || t('states.emptyDescription')}</p>
    </div>
  );
}

export default EmptyState;
