import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Navbar from '@/components/navigation/Navbar';
import Footer from '@/components/navigation/Footer';
import PageTransitionDoor from '@/components/common/PageTransitionDoor';
import FloatingWhatsApp from '@/components/common/FloatingWhatsApp';
import styles from './PublicLayout.module.css';

const MotionMain = motion.main;

function PublicLayout() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  return (
    <div className={styles.wrapper}>
      <PageTransitionDoor />
      <a href="#main-content" className={styles.skipLink}>
        {t('layout.skipToContent')}
      </a>
      <Navbar />
      <MotionMain
        key={pathname}
        id="main-content"
        className={styles.main}
        initial={{ opacity: 0.85 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.15 }}
      >
        <Outlet />
      </MotionMain>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default PublicLayout;
