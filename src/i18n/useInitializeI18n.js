import { useState, useEffect, useCallback } from 'react';
import { Globals } from 'utils';
import { InitialI18n } from 'i18n/i18n-context';
import Polyglot from 'node-polyglot';

export default function useInitializeI18n() {
  const [i18n, setI18n] = useState(InitialI18n);

  const loadLocale = useCallback((locale) => {
    console.log(`Loading locale: ${locale}`);
    import(`i18n/lang/i18n.${locale}.js`)
      .then(translations => {
        const polyglot = new Polyglot({ locale, phrases: translations.default });
        const t = polyglot.t.bind(polyglot);
        setI18n({
          t,
          locale,
          setLocale: loadLocale,
        });
      });
  }, []);

  useEffect(() => { // Load the default locale
    loadLocale(Globals.LOCALES.en);
  }, [loadLocale]);

  return i18n;
}
