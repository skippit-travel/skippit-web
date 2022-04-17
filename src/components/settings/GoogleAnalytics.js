import { useEffect } from "react";
import { useRouter } from 'next/router'
import Script from "next/script";
import { GoogleAnalyticsActive, GoogleAnalyticsId } from "utils/env-vars";
import { pageview } from 'utils/gtm';

const GoogleAnalytics = () => {
  const router = useRouter();

  useEffect(() => {
    if (GoogleAnalyticsActive) {
      router.events.on('routeChangeComplete', pageview)
      return () => {
        router.events.off('routeChangeComplete', pageview)
      }
    }
  }, [router.events]);

  console.log("is google analytics active: " + GoogleAnalyticsActive);

  if (!GoogleAnalyticsActive) return null;
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GoogleAnalyticsId}`}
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

          gtag('config', '${GoogleAnalyticsId}');
        `,
        }}
      />
    </>
  );
};

export default GoogleAnalytics;
