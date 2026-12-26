import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import useLocalizedValue from '@/hooks/useLocalizedValue';
import styles from './ProgramCard.module.css';

function ProgramCard({ program }) {
  const { t } = useTranslation();
  const { pick } = useLocalizedValue();

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img
          src={program.image}
          alt={pick(program.title)}
          className={styles.image}
          loading="lazy"
        />
        <span className={styles.statusBadge}>{pick(program.statusLabel)}</span>
      </div>
      <div className={styles.body}>
        <span className={styles.category}>{pick(program.category)}</span>
        <h3 className={styles.title}>{pick(program.title)}</h3>
        <p className={styles.summary}>{pick(program.summary)}</p>
        <div className={styles.footer}>
          <Link to={`/programs/${program.slug}`} className={styles.link}>
            <span>{t('actions.viewDetails')}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProgramCard;
