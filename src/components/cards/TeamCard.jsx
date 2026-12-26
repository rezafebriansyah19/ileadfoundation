import { Building2 } from 'lucide-react';
import useLocalizedValue from '@/hooks/useLocalizedValue';
import styles from './TeamCard.module.css';

function TeamCard({ member }) {
  const { pick } = useLocalizedValue();

  return (
    <article className={styles.card}>
      <div className={styles.iconWrap}>
        <Building2 size={22} aria-hidden="true" />
      </div>
      <span className={styles.division}>{pick(member.division)}</span>
      <h3 className={styles.role}>{pick(member.role)}</h3>
      <p className={styles.description}>{pick(member.description)}</p>
    </article>
  );
}

export default TeamCard;
