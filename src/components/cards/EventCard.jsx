import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import useLocalizedValue from '@/hooks/useLocalizedValue';
import styles from './EventCard.module.css';

function EventCard({ event }) {
  const { t } = useTranslation();
  const { pick } = useLocalizedValue();

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img
          src={event.image}
          alt={pick(event.title)}
          className={styles.image}
          loading="lazy"
        />
        <span className={styles.status}>{pick(event.registrationLabel)}</span>
      </div>
      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.metaItem}>
            <Calendar size={14} aria-hidden="true" />
            {event.date}
          </span>
          <span className={styles.metaItem}>
            <MapPin size={14} aria-hidden="true" />
            {pick(event.location)}
          </span>
        </div>
        <h3 className={styles.title}>{pick(event.title)}</h3>
        <p className={styles.summary}>{pick(event.summary)}</p>
        <div className={styles.footer}>
          <Link to={`/events/${event.slug}`} className={styles.link}>
            <span>{t('actions.viewDetails')}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default EventCard;
