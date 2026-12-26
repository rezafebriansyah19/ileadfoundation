import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Sets document.title consistently across public pages.
 * @param {string} titleKey - i18next translation key for the page title
 */
function useDocumentTitle(titleKey) {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const pageTitle = titleKey ? t(titleKey) : '';
    const brand = t('brand.name');
    document.title = pageTitle ? `${pageTitle} | ${brand}` : brand;
  }, [t, titleKey, i18n.language]);
}

export default useDocumentTitle;
