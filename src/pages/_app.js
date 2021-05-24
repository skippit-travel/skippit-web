import PropTypes from 'prop-types';
import React, { useEffect } from 'react';
import AuthContext from 'auth/AuthContext';
import I18nContext from 'i18n/i18n-context';
import { useInitializeAuth } from 'auth';
import useInitializeI18n from 'i18n/useInitializeI18n';
import { StyledEngineProvider } from '@material-ui/core';
import { ThemeProvider } from 'styled-components';
import DateFnsAdapter from '@material-ui/lab/AdapterDateFns';
import LocalizationProvider from '@material-ui/lab/LocalizationProvider';
import theme from 'styles/theme';
import GlobalStyle from 'styles/globalStyles';
import Loading from 'components/general/loading';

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
    <I18nContext.Provider value={i18n}>
      <AuthContext.Provider value={auth}>
        <StyledEngineProvider injectFirst>
          <ThemeProvider theme={theme}>
            <LocalizationProvider dateAdapter={DateFnsAdapter}>
              <GlobalStyle />
              <Component {...pageProps} />
              <Loading />
            </LocalizationProvider>
          </ThemeProvider>
        </StyledEngineProvider>
      </AuthContext.Provider>
    </I18nContext.Provider>
  );
}

App.propTypes = {
  Component: PropTypes.oneOfType([PropTypes.element, PropTypes.func]).isRequired,
  pageProps: PropTypes.object.isRequired,
};
