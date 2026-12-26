import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Compass,
  Cpu,
  GraduationCap,
  HeartHandshake,
  TrendingUp,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import useLocalizedValue from '@/hooks/useLocalizedValue';
import { ROUTES } from '@/utils/constants';
import styles from './FocusAreaCard.module.css';

const ICON_MAP = {
  GraduationCap,
  Compass,
  HeartHandshake,
  Building2,
  TrendingUp,
  Cpu,
};

function FocusAreaCard({
  area,
  showImage = false,
  showHighlights = false,
  showExploreLink = true,
}) {
  const { t } = useTranslation();
  const { pick } = useLocalizedValue();
  const IconComponent = ICON_MAP[area.iconName] || Compass;
  const highlights = pick(area.highlights);

  return (
    <article className={styles.card}>
      {showImage && area.image && (
        <div className={styles.imageWrap}>
          <img
            src={area.image}
            alt={pick(area.title)}
            className={styles.image}
            loading="lazy"
          />
        </div>
      )}
      <div className={styles.body}>
        <div className={styles.iconBox}>
          <IconComponent size={22} aria-hidden="true" />
        </div>
        <h3 className={styles.title}>{pick(area.title)}</h3>
        <p className={styles.description}>{pick(area.description)}</p>
        {showHighlights && Array.isArray(highlights) && (
          <ul className={styles.highlights}>
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {showExploreLink && (
          <div className={styles.footer}>
            <Link to={ROUTES.PROGRAMS} className={styles.exploreLink}>
              <span>{t('actions.exploreMore')}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}

export default FocusAreaCard;
