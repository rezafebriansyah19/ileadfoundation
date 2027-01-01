import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  ChevronDown,
  Handshake,
  Menu,
  X,
} from 'lucide-react';
import logoImg from '@/assets/I Lead Foundation Logo.png';
import { OFFICIAL_CONTACT, SOCIAL_LINKS } from '@/data/contactInfo';
import { ROUTES } from '@/utils/constants';
import LanguageSwitcher from '@/components/common/LanguageSwitcher';
import ThemeToggle from '@/components/common/ThemeToggle';
import Button from '@/components/common/Button';
import styles from './Navbar.module.css';

const NAV_GROUPS = [
  {
    id: 'home',
    type: 'link',
    to: ROUTES.HOME,
    key: 'nav.home',
    end: true,
  },
  {
    id: 'org',
    type: 'dropdown',
    key: 'nav.aboutGroup',
    items: [
      { to: ROUTES.ABOUT, key: 'nav.about' },
      { to: ROUTES.FOUNDERS, key: 'nav.founders' },
      { to: ROUTES.TEAM, key: 'nav.team' },
      { to: ROUTES.TRANSPARENCY, key: 'nav.transparency' },
    ],
  },
  {
    id: 'programs',
    type: 'dropdown',
    key: 'nav.programsGroup',
    items: [
      { to: ROUTES.FOCUS_AREAS, key: 'nav.focusAreas' },
      { to: ROUTES.PROGRAMS, key: 'nav.programs' },
      { to: ROUTES.GALLERY, key: 'nav.gallery' },
    ],
  },
  {
    id: 'publications',
    type: 'dropdown',
    key: 'nav.newsGroup',
    items: [
      { to: ROUTES.NEWS, key: 'nav.news' },
      { to: ROUTES.EVENTS, key: 'nav.events' },
    ],
  },
  {
    id: 'partnership',
    type: 'link',
    to: ROUTES.PARTNERSHIP,
    key: 'nav.partnership',
  },
  {
    id: 'contact',
    type: 'link',
    to: ROUTES.CONTACT,
    key: 'nav.contact',
  },
];

function Navbar() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef(null);

  const closeAll = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  useEffect(() => {
    closeAll();
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      ref={navRef}
      className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}
    >
      {/* Top Executive Utility Bar (Desktop) */}
      <div className={`${styles.topBar} ${isScrolled ? styles.topBarHidden : ''}`}>
        <div className={`container ${styles.topBarInner}`}>
          <div className={styles.topContacts}>
            <a
              href={OFFICIAL_CONTACT.emailHref}
              className={styles.topContactLink}
            >
              <img src={OFFICIAL_CONTACT.emailLogo} alt="" className={styles.topMiniLogo} />
              <span>{OFFICIAL_CONTACT.email}</span>
            </a>
            <span className={styles.topDivider} aria-hidden="true" />
            <a
              href={OFFICIAL_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.topContactLink}
            >
              <img src={OFFICIAL_CONTACT.waLogo} alt="" className={styles.topMiniLogo} />
              <span>{OFFICIAL_CONTACT.whatsappDisplay}</span>
            </a>
            <span className={styles.topDivider} aria-hidden="true" />
            <div className={styles.topSocialIcons}>
              {SOCIAL_LINKS.slice(0, 2).map((soc) => (
                <a
                  key={soc.id}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.topSocialIconLink}
                  aria-label={soc.name}
                  title={`${soc.name} (${soc.handle})`}
                >
                  <img src={soc.logo} alt={soc.name} className={styles.topMiniLogo} />
                </a>
              ))}
            </div>
          </div>

          <div className={styles.topLinks}>
            <Link to={ROUTES.TRANSPARENCY} className={styles.topQuickLink}>
              {t('nav.transparency')}
            </Link>
            <Link to={ROUTES.VOLUNTEER} className={styles.topQuickLink}>
              {t('nav.volunteer')}
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className={`container ${styles.inner}`}>
        <Link to={ROUTES.HOME} className={styles.brand} onClick={closeAll}>
          <img
            src={logoImg}
            alt="I Lead Foundation"
            className={styles.logo}
          />
          <div className={styles.brandText}>
            <span className={styles.brandName}>{t('brand.name')}</span>
            <span className={styles.brandSub}>{t('brand.fullName')}</span>
          </div>
        </Link>

        <nav className={styles.desktopNav} aria-label="Main navigation">
          <ul className={styles.navList}>
            {NAV_GROUPS.map((group) => {
              if (group.type === 'link') {
                return (
                  <li key={group.id}>
                    <NavLink
                      to={group.to}
                      end={group.end}
                      className={({ isActive }) =>
                        `${styles.navLink} ${isActive ? styles.activeLink : ''}`
                      }
                    >
                      {t(group.key)}
                    </NavLink>
                  </li>
                );
              }

              const isOpen = openDropdown === group.id;
              const isGroupActive = group.items.some((item) =>
                pathname.startsWith(item.to)
              );

              return (
                <li
                  key={group.id}
                  className={styles.dropdownWrapper}
                  onMouseEnter={() => setOpenDropdown(group.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    className={`${styles.dropdownTrigger} ${
                      isGroupActive ? styles.activeLink : ''
                    }`}
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenDropdown((prev) =>
                        prev === group.id ? null : group.id
                      )
                    }
                  >
                    <span>{t(group.key)}</span>
                    <ChevronDown
                      size={14}
                      className={`${styles.chevron} ${
                        isOpen ? styles.chevronOpen : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className={styles.dropdownMenu} role="menu">
                      {group.items.map((item) => (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          role="menuitem"
                          onClick={closeAll}
                          className={({ isActive }) =>
                            `${styles.dropdownItem} ${
                              isActive ? styles.dropdownItemActive : ''
                            }`
                          }
                        >
                          {t(item.key)}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.actions}>
          <ThemeToggle />
          <LanguageSwitcher />
          <div className={styles.desktopCta}>
            <Link
              to={ROUTES.PARTNERSHIP}
              className={styles.ctaIconBtn}
              aria-label={t('actions.collaborate')}
              title={t('actions.collaborate')}
            >
              <Handshake size={18} aria-hidden="true" />
            </Link>
          </div>
          <button
            type="button"
            className={styles.mobileToggle}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t('actions.close') : t('actions.menu')}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav className={styles.mobileDrawer} aria-label="Mobile navigation">
          <div className={styles.mobileSections}>
            {NAV_GROUPS.map((group) => {
              if (group.type === 'link') {
                return (
                  <NavLink
                    key={group.id}
                    to={group.to}
                    end={group.end}
                    onClick={closeAll}
                    className={({ isActive }) =>
                      `${styles.mobileLink} ${
                        isActive ? styles.activeMobileLink : ''
                      }`
                    }
                  >
                    {t(group.key)}
                  </NavLink>
                );
              }

              return (
                <div key={group.id} className={styles.mobileGroup}>
                  <span className={styles.mobileGroupLabel}>{t(group.key)}</span>
                  <div className={styles.mobileGroupItems}>
                    {group.items.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        onClick={closeAll}
                        className={({ isActive }) =>
                          `${styles.mobileLink} ${
                            isActive ? styles.activeMobileLink : ''
                          }`
                        }
                      >
                        {t(item.key)}
                      </NavLink>
                    ))}
                  </div>
                </div>
              );
            })}
            <NavLink
              to={ROUTES.VOLUNTEER}
              onClick={closeAll}
              className={({ isActive }) =>
                `${styles.mobileLink} ${isActive ? styles.activeMobileLink : ''}`
              }
            >
              {t('nav.volunteer')}
            </NavLink>
          </div>

          <div className={styles.mobileCtaWrap}>
            <Button
              to={ROUTES.PARTNERSHIP}
              variant="primary"
              size="md"
              onClick={closeAll}
              style={{ width: '100%' }}
            >
              <span>{t('actions.collaborate')}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
