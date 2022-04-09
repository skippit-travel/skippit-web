import React from 'react';
import Script from 'next/script'
import { GoogleAnalyticsId } from 'utils/env-vars';

const GoogleAnalytics = () => {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GoogleAnalyticsId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', '${GoogleAnalyticsId}');
        `}
      </Script>
    </>
  );
};

export default GoogleAnalytics;