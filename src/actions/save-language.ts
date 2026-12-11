import api from 'actions/api';
import { paths } from 'actions/paths';
import type { Language } from 'i18n/use-i18n';

export default function saveLanguage(locale: Language) {
  // swallowed on purpose: signing in and switching language must work even when the language of emails cannot be saved
  api.put(paths.settingsPersonalLocale, { locale }).catch(() => {});
}
