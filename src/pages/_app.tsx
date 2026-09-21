import Head from 'next/head';
import { useEffect } from 'react';
import NextApp, { AppContext, AppProps } from 'next/app';
import AuthContext from 'auth/AuthContext';
import I18nContext from 'i18n/i18n-context';
import Loading from 'components/general/loading';
import useInitializeAuth from 'auth/useInitializeAuth';
import useInitializeI18n from 'i18n/useInitializeI18n';
import { LocalizationProvider } from '@mui/x-date-pickers';
import GoogleAnalytics from 'components/settings/GoogleAnalytics';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFnsV3';
import StyledEngineProvider from '@mui/material/StyledEngineProvider';
import { NotificationProvider } from 'components/general/Notification';
import { PublicConfig, getPublicConfig, readPublicConfigFromEnv, setPublicConfig } from 'utils/public-config';
import 'styles/variables.css';
import 'styles/global.css';

type SkippitAppProps = AppProps & { publicConfig: PublicConfig };

export default function App({ Component, pageProps, publicConfig }: SkippitAppProps) {
  setPublicConfig(publicConfig);
  const i18n = useInitializeI18n();
  const auth = useInitializeAuth();

  useEffect(() => {
    // Remove the server-side injected CSS.
    const jssStyles = document.querySelector('#jss-server-side');
    if (jssStyles?.parentElement) {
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
          <StyledEngineProvider injectFirst>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <NotificationProvider>
                <Component {...pageProps} />
                <Loading />
              </NotificationProvider>
            </LocalizationProvider>
          </StyledEngineProvider>
        </AuthContext.Provider>
      </I18nContext.Provider>
      <GoogleAnalytics />
    </>
  );
}

// Runs on the server for every request, so the page carries the current
// environment. On client-side navigation the already loaded config is reused.
App.getInitialProps = async (context: AppContext) => {
  const appProps = await NextApp.getInitialProps(context);
  const publicConfig = typeof window === 'undefined' ? readPublicConfigFromEnv() : getPublicConfig();
  return { ...appProps, publicConfig };
};
