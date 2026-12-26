import { useTranslation } from 'react-i18next';

/**
 * Helper hook to resolve bilingual { id, en } fields from centralized data.
 */
function useLocalizedValue() {
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith('en') ? 'en' : 'id';

  const pick = (value) => {
    if (value == null) return '';
    if (typeof value === 'object' && !Array.isArray(value)) {
      return value[lang] ?? value.id ?? value.en ?? '';
    }
    return value;
  };

  return { lang, pick };
}

export default useLocalizedValue;
