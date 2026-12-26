import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import logoImg from '@/assets/I Lead Foundation Logo.png';
import styles from './PageTransitionDoor.module.css';

const MotionDiv = motion.div;

function PageTransitionDoor() {
  const { pathname } = useLocation();
  const isFirstRender = useRef(true);
  const [phase, setPhase] = useState('idle'); // 'idle' | 'closing' | 'opening'

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return undefined;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

    if (prefersReducedMotion) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return undefined;
    }

    setPhase('closing');

    const closeTimer = window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      setPhase('opening');
    }, 260);

    const doneTimer = window.setTimeout(() => {
      setPhase('idle');
    }, 640);

    return () => {
      window.clearTimeout(closeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [pathname]);

  const isVisible = phase !== 'idle';

  return (
    <AnimatePresence>
      {isVisible && (
        <div className={styles.overlay} aria-hidden="true">
          <MotionDiv
            className={`${styles.door} ${styles.leftDoor}`}
            initial={{ x: '-100%' }}
            animate={{ x: phase === 'closing' ? '0%' : '-100%' }}
            transition={{
              duration: phase === 'closing' ? 0.24 : 0.34,
              ease: [0.65, 0, 0.35, 1],
            }}
          />

          <MotionDiv
            className={`${styles.door} ${styles.rightDoor}`}
            initial={{ x: '100%' }}
            animate={{ x: phase === 'closing' ? '0%' : '100%' }}
            transition={{
              duration: phase === 'closing' ? 0.24 : 0.34,
              ease: [0.65, 0, 0.35, 1],
            }}
          />

          <MotionDiv
            className={styles.emblemWrap}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{
              opacity: phase === 'closing' ? 1 : 0,
              scale: phase === 'closing' ? 1 : 0.94,
            }}
            transition={{ duration: 0.18 }}
          >
            <img src={logoImg} alt="" className={styles.emblemLogo} />
            <span className={styles.emblemText}>I LEAD FOUNDATION</span>
          </MotionDiv>
        </div>
      )}
    </AnimatePresence>
  );
}

export default PageTransitionDoor;
