import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Button from '@/components/common/Button';
import heroBg from '@/assets/6.jpeg';
import { ROUTES } from '@/utils/constants';
import styles from './HeroSection.module.css';

const MotionDiv = motion.div;

function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className={styles.hero}>
      <img
        src={heroBg}
        alt=""
        className={styles.bgImage}
        aria-hidden="true"
      />
      <div className={styles.scrim} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <MotionDiv
          className={styles.content}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <span className={styles.eyebrow}>{t('home.hero.eyebrow')}</span>
          <h1 className={styles.headline}>{t('home.hero.headline')}</h1>
          <p className={styles.supporting}>{t('home.hero.supporting')}</p>
          <div className={styles.actions}>
            <Button to={ROUTES.ABOUT} variant="gold" size="lg">
              <span>{t('home.hero.primaryCta')}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <Button to={ROUTES.PARTNERSHIP} variant="outlineLight" size="lg">
              {t('home.hero.secondaryCta')}
            </Button>
          </div>
        </MotionDiv>
      </div>
    </section>
  );
}

export default HeroSection;
