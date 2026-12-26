import { CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import useLocalizedValue from '@/hooks/useLocalizedValue';
import styles from './FounderCard.module.css';

function FounderCard({ founder, prominent = false, showResponsibilities = true }) {
  const { t } = useTranslation();
  const { pick } = useLocalizedValue();
  const responsibilities = pick(founder.responsibilities);

  return (
    <article
      className={`${styles.card} ${prominent ? styles.prominent : ''}`.trim()}
    >
      <div className={styles.portraitWrap}>
        <img
          src={founder.photo}
          alt={founder.name}
          className={styles.portrait}
          loading="lazy"
        />
        <span
          className={`${styles.badge} ${
            founder.isMainFounder ? styles.mainBadge : styles.coBadge
          }`}
        >
          {founder.isMainFounder
            ? t('pages.founders.mainFounderBadge')
            : t('pages.founders.coFounderBadge')}
        </span>
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{founder.name}</h3>
        <p className={styles.role}>{pick(founder.role)}</p>
        <p className={styles.summary}>{pick(founder.summary)}</p>

        {showResponsibilities && Array.isArray(responsibilities) && (
          <div className={styles.respBlock}>
            <h4 className={styles.respTitle}>
              {t('pages.founders.responsibilitiesTitle')}
            </h4>
            <ul className={styles.respList}>
              {responsibilities.map((item) => (
                <li key={item} className={styles.respItem}>
                  <CheckCircle2
                    size={14}
                    className={styles.respIcon}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}

export default FounderCard;
