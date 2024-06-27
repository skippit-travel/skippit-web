import PropTypes from 'prop-types';
import React, { useEffect } from 'react';
import Head from 'next/head';
import AuthContext from 'auth/AuthContext';
import I18nContext from 'i18n/i18n-context';
import useInitializeAuth from 'auth/useInitializeAuth';
import useInitializeI18n from 'i18n/useInitializeI18n';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFnsV3';
import theme from 'styles/theme';
import Loading from 'components/general/loading';
import { ThemeProvider } from 'styled-components';
import GoogleAnalytics from 'components/settings/GoogleAnalytics';
import StyledEngineProvider from '@mui/material/StyledEngineProvider';
import { NotificationProvider } from 'components/general/Notification';
import 'styles/variables.css';
import 'styles/global.css';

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
      </Head>
      <I18nContext.Provider value={i18n}>
        <AuthContext.Provider value={auth}>
          <ThemeProvider theme={theme}>
            <StyledEngineProvider injectFirst>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <NotificationProvider>
                  <Component {...pageProps} />
                  <Loading />
                </NotificationProvider>
              </LocalizationProvider>
            </StyledEngineProvider>
          </ThemeProvider>
        </AuthContext.Provider>
      </I18nContext.Provider>
      <GoogleAnalytics />
    </>
  );
}

App.propTypes = {
  Component: PropTypes.oneOfType([PropTypes.element, PropTypes.func]).isRequired,
  pageProps: PropTypes.object.isRequired,
};
