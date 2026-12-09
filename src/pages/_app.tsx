import Head from 'next/head';
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';
import NextApp, { AppContext, AppProps } from 'next/app';
import { SWRConfig } from 'swr';
import { swrConfig } from 'actions/swr-config';
import Loading from 'components/general/loading/loading';
import { PrivatePageContext } from 'auth/private-page';
import { LocalizationProvider } from '@mui/x-date-pickers';
import GoogleAnalytics from 'components/settings/google-analytics';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFnsV3';
import StyledEngineProvider from '@mui/material/StyledEngineProvider';
import { ThemeProvider } from '@mui/material/styles';
import theme from 'styles/theme';
import { NotificationProvider } from 'components/general/notification';
import { PublicConfig, getPublicConfig, readPublicConfigFromEnv, setPublicConfig } from 'utils/public-config';
import 'styles/variables.scss';
import 'styles/global.scss';
import 'styles/tailwind.css';

type SkippitAppProps = AppProps & { publicConfig: PublicConfig };

const bricolageGrotesque = Bricolage_Grotesque({ subsets: ['latin'], axes: ['opsz'] });
const instrumentSans = Instrument_Sans({ subsets: ['latin'] });

export default function App({ Component, pageProps, publicConfig }: SkippitAppProps) {
  setPublicConfig(publicConfig);
  return (
    <>
      <Head>
        <meta name="theme-color" />
        <meta charSet="utf-8" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <style jsx global>{`
        :root {
          --font-bricolage-grotesque: ${bricolageGrotesque.style.fontFamily};
          --font-instrument-sans: ${instrumentSans.style.fontFamily};
        }
      `}</style>
      <PrivatePageContext.Provider value={'requiresAuth' in Component}>
        <SWRConfig value={swrConfig}>
          <StyledEngineProvider injectFirst>
            <ThemeProvider theme={theme}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <NotificationProvider>
                  <Component {...pageProps} />
                  <Loading />
                </NotificationProvider>
              </LocalizationProvider>
            </ThemeProvider>
          </StyledEngineProvider>
        </SWRConfig>
      </PrivatePageContext.Provider>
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
