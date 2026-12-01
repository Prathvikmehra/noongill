// React hook that binds localize() to the current app language.
// Components call the returned function on any backend content field.
// Keeps UI code short while keeping utils/localize.js free of React imports.

import { useLanguage } from './LanguageContext';
import { localize } from './localize';

export function useLocalize() {
  const { language } = useLanguage();
  return (value) => localize(value, language);
}
