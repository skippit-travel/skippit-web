import Head from 'next/head';
import { Manrope, Montserrat, Nunito_Sans, Open_Sans } from 'next/font/google';
import NextApp, { AppContext, AppProps } from 'next/app';
import { SWRConfig } from 'swr';
import { swrConfig } from 'actions/swr-config';
import { I18nProvider, getI18n } from 'i18n/use-i18n';
import Loading from 'components/general/loading/loading';
import { PrivatePageContext } from 'auth/private-page';
import GoogleAnalytics from 'components/settings/google-analytics';
import { NotificationProvider } from 'components/general/notification';
import { PublicConfig, getPublicConfig, readPublicConfigFromEnv, setPublicConfig } from 'utils/public-config';
import 'styles/tailwind.css';

type SkippitAppProps = AppProps & { publicConfig: PublicConfig };

const montserrat = Montserrat({ subsets: ['latin'] });
const nunitoSans = Nunito_Sans({ subsets: ['latin'] });
const greekDisplay = Manrope({ subsets: ['greek'], preload: false, adjustFontFallback: false });
const greekSans = Open_Sans({ subsets: ['greek'], preload: false, adjustFontFallback: false });

// The brand fonts have no Greek letters, and the Arial fallback that follows each of them does: without this order Greek shows in Arial.
const withGreek = (brandFont: string, greekFont: string) => brandFont.replace(',', `, ${greekFont},`);

export default function App({ Component, pageProps: { fallback = {}, ...pageProps }, router, publicConfig }: SkippitAppProps) {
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
          --font-montserrat: ${withGreek(montserrat.style.fontFamily, greekDisplay.style.fontFamily)};
          --font-nunito-sans: ${withGreek(nunitoSans.style.fontFamily, greekSans.style.fontFamily)};
        }
      `}</style>
      <I18nProvider value={getI18n(router.locale)}>
        <PrivatePageContext.Provider value={'requiresAuth' in Component}>
          <SWRConfig value={{ ...swrConfig, fallback }}>
            <NotificationProvider>
              <Component {...pageProps} />
              <Loading />
            </NotificationProvider>
          </SWRConfig>
        </PrivatePageContext.Provider>
      </I18nProvider>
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
