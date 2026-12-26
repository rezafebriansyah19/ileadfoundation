import { Globe2, Handshake, Layers, Users } from 'lucide-react';
import useLocalizedValue from '@/hooks/useLocalizedValue';
import styles from './StatCard.module.css';

const ICON_MAP = {
  Users,
  Layers,
  Globe2,
  Handshake,
};

function StatCard({ stat }) {
  const { pick } = useLocalizedValue();
  const IconComponent = ICON_MAP[stat.iconName] || Layers;

  return (
    <article className={styles.card}>
      <div className={styles.iconWrap}>
        <IconComponent size={22} aria-hidden="true" />
      </div>
      <h3 className={styles.title}>{pick(stat.title)}</h3>
      <p className={styles.description}>{pick(stat.description)}</p>
    </article>
  );
}

export default StatCard;
