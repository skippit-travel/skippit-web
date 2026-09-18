import { useEffect } from "react";
import { useRouter } from 'next/router'
import Script from "next/script";
import { getPublicConfig } from 'utils/public-config';
import { pageview } from 'utils/gtm';

const GoogleAnalytics = () => {
  const router = useRouter();
  const { googleAnalyticsId } = getPublicConfig();
  const active = googleAnalyticsId !== '';

  useEffect(() => {
    if (active) {
      router.events.on('routeChangeComplete', pageview)
      return () => {
        router.events.off('routeChangeComplete', pageview)
      }
    }
  }, [router.events, active]);

  if (!active) return null;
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
