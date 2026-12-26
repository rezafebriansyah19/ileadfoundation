import Breadcrumb from '@/components/common/Breadcrumb';
import defaultHeroImg from '@/assets/6.jpeg';
import styles from './PageHero.module.css';

function PageHero({
  title,
  subtitle,
  breadcrumbItems = [],
  eyebrow,
  backgroundImage = defaultHeroImg,
}) {
  return (
    <section className={styles.hero}>
      <img
        src={backgroundImage}
        alt=""
        className={styles.bgImage}
        aria-hidden="true"
      />
      <div className={styles.scrim} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        {breadcrumbItems.length > 0 && <Breadcrumb items={breadcrumbItems} />}
        {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
    </section>
  );
}

export default PageHero;
