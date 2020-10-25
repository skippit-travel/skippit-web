import React, { useCallback, useEffect, useState } from 'react';
import { Globals } from 'utils';
import Polyglot from 'node-polyglot';
import JwtContext from 'auth/JwtContext';
import I18nContext, { InitialI18n } from 'i18n/i18n-context';
import IdTokenContext from 'auth/IdTokenContext';
import { useInitializeAuth } from 'auth';
import { ThemeProvider } from '@material-ui/core/styles';
import CssBaseline from '@material-ui/core/CssBaseline';
import theme from 'styles/theme';
import GlobalStyle from 'styles/globalStyles';

export default function App({ Component, pageProps }) {
  const [i18n, setI18n] = useState(InitialI18n);
  const { jwt, idToken } = useInitializeAuth();

  const loadLocale = useCallback((locale) => {
    console.log(`Loading locale: ${locale}`);
    import(`i18n/lang/i18n.${locale}.js`)
      .then((i18n) => {
        const polyglot = new Polyglot({ locale, phrases: i18n.default });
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

  useEffect(() => { // Remove the server-side injected CSS.
    const jssStyles = document.querySelector('#jss-server-side');
    if (jssStyles) {
      jssStyles.parentElement.removeChild(jssStyles);
    }
  }, []);

  return (
    <I18nContext.Provider value={i18n}>
      <JwtContext.Provider value={jwt}>
        <IdTokenContext.Provider value={idToken}>
          <ThemeProvider theme={theme}>
            <GlobalStyle />
            <Component {...pageProps} />
          </ThemeProvider>
        </IdTokenContext.Provider>
      </JwtContext.Provider>
    </I18nContext.Provider>
  );
}
