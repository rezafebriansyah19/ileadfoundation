import { Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/contexts/ThemeContext';
import styles from './ThemeToggle.module.css';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { i18n } = useTranslation();
  const isEn = i18n.language?.startsWith('en');
  const isDark = theme === 'dark';

  const label = isDark
    ? isEn
      ? 'Switch to Light Mode'
      : 'Ganti ke Mode Terang'
    : isEn
      ? 'Switch to Dark Mode'
      : 'Ganti ke Mode Gelap';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={styles.toggle}
      aria-label={label}
      title={label}
    >
      {isDark ? (
        <Sun size={18} className={styles.sunIcon} aria-hidden="true" />
      ) : (
        <Moon size={18} className={styles.moonIcon} aria-hidden="true" />
      )}
    </button>
  );
}

export default ThemeToggle;
