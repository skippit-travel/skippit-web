import PropTypes from 'prop-types';
import React, { useEffect } from 'react';
import JwtContext from 'auth/JwtContext';
import I18nContext from 'i18n/i18n-context';
import IdTokenContext from 'auth/IdTokenContext';
import { useInitializeAuth } from 'auth';
import useInitializeI18n from 'i18n/useInitializeI18n';
import { StylesProvider } from '@material-ui/core/styles';
import { ThemeProvider } from 'styled-components';
import DateFnsAdapter from '@material-ui/lab/AdapterDateFns';
import LocalizationProvider from '@material-ui/lab/LocalizationProvider';
import theme from 'styles/theme';
import GlobalStyle from 'styles/globalStyles';
import Loading from 'components/general/loading';

export default function App({ Component, pageProps }) {
  const i18n = useInitializeI18n();
  const { jwt, idToken } = useInitializeAuth();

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
          <StylesProvider injectFirst>
            <ThemeProvider theme={theme}>
              <LocalizationProvider dateAdapter={DateFnsAdapter}>
                <GlobalStyle />
                <Component {...pageProps} />
                <Loading />
              </LocalizationProvider>
            </ThemeProvider>
          </StylesProvider>
        </IdTokenContext.Provider>
      </JwtContext.Provider>
    </I18nContext.Provider>
  );
}

// App.propTypes = {
//   Component: PropTypes.element.isRequired,
//   pageProps: PropTypes.object.isRequired,
// };
