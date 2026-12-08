import Router from 'next/router';
import Script from 'next/script';
import { getPublicConfig } from 'utils/public-config';
import { pageview } from 'utils/gtm';

if (typeof window !== 'undefined') {
  Router.events.on('routeChangeComplete', (url: string) => {
    if (getPublicConfig().googleAnalyticsId !== '') pageview(url);
  });
}

const GoogleAnalytics = () => {
  const { googleAnalyticsId } = getPublicConfig();

  if (googleAnalyticsId === '') return null;
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
        strategy="afterInteractive"
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', '${googleAnalyticsId}');
        `,
        }}
      />
    </>
  );
};

export default GoogleAnalytics;
