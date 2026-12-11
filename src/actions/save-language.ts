import api from 'actions/api';
import { paths } from 'actions/paths';
import { getAccessToken } from 'auth/auth-store';
import type { Language } from 'i18n/use-i18n';

export default async function saveLanguage(locale: Language) {
  if (!(await getAccessToken())) return;
  // swallowed on purpose: signing in and switching language must work even when the language of emails cannot be saved
  await api.put(paths.settingsPersonalLocale, { locale }).catch(() => {});
}
