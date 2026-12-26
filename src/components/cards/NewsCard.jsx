import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import useLocalizedValue from '@/hooks/useLocalizedValue';
import styles from './NewsCard.module.css';

function NewsCard({ article }) {
  const { t } = useTranslation();
  const { pick } = useLocalizedValue();

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img
          src={article.image}
          alt={pick(article.title)}
          className={styles.image}
          loading="lazy"
        />
      </div>
      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.category}>{pick(article.category)}</span>
          <span className={styles.date}>
            <Calendar size={13} aria-hidden="true" />
            {article.date}
          </span>
        </div>
        <h3 className={styles.title}>{pick(article.title)}</h3>
        <p className={styles.excerpt}>{pick(article.excerpt)}</p>
        <div className={styles.footer}>
          <Link to={`/news/${article.slug}`} className={styles.link}>
            <span>{t('actions.learnMore')}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default NewsCard;
