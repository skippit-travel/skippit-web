import PropTypes from 'prop-types';
import React, { useEffect } from 'react';
import Head from 'next/head';
import AuthContext from 'auth/AuthContext';
import I18nContext from 'i18n/i18n-context';
import { useInitializeAuth } from 'auth';
import gbLocale from 'date-fns/locale/en-GB';
import useInitializeI18n from 'i18n/useInitializeI18n';
import DateFnsAdapter from '@mui/lab/AdapterDateFns';
import LocalizationProvider from '@mui/lab/LocalizationProvider';
import theme from 'styles/theme';
import GlobalStyle from 'styles/globalStyles';
import Loading from 'components/general/loading';
import { ThemeProvider } from 'styled-components';

export default function App({ Component, pageProps }) {
  const i18n = useInitializeI18n();
  const auth = useInitializeAuth();

  useEffect(() => { // Remove the server-side injected CSS.
    const jssStyles = document.querySelector('#jss-server-side');
    if (jssStyles) {
      jssStyles.parentElement.removeChild(jssStyles);
    }
  }, []);

  // TODO: Not sure if we need this
  if (i18n?.locale === null) return null;
  return (
    <>
      <Head>
        {/* PWA primary color */}
        <meta name="theme-color" />
        <meta charSet="utf-8" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css?family=Roboto:300,400,500,700&display=swap"
        />
      </Head>
      <I18nContext.Provider value={i18n}>
        <AuthContext.Provider value={auth}>
          <ThemeProvider theme={theme}>
            <LocalizationProvider dateAdapter={DateFnsAdapter} locale={gbLocale}>
              <GlobalStyle />
              <Component {...pageProps} />
              <Loading />
            </LocalizationProvider>
          </ThemeProvider>
        </AuthContext.Provider>
      </I18nContext.Provider>
    </>
  );
}

App.propTypes = {
  Component: PropTypes.oneOfType([PropTypes.element, PropTypes.func]).isRequired,
  pageProps: PropTypes.object.isRequired,
};
