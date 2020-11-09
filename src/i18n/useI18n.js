import { useContext } from 'react';
import I18nContext from 'i18n/i18n-context';

export default function useI18n() {
  return useContext(I18nContext);
}
