import { Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import styles from './StateBox.module.css';

function LoadingState({ message }) {
  const { t } = useTranslation();

  return (
    <div className={styles.box} role="status" aria-live="polite">
      <Loader2 size={28} className={styles.spinner} aria-hidden="true" />
      <p className={styles.text}>{message || t('states.loading')}</p>
    </div>
  );
}

export default LoadingState;
