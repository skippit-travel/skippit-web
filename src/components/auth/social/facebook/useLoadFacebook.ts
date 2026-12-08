import { useState, useEffect } from 'react';
import { getPublicConfig } from 'utils/public-config';

type FacebookSdk = {
  init: (options: { xfbml: boolean; cookie: boolean; appId: string; version: string }) => void;
  login: (callback: (res: { authResponse?: { accessToken?: string } }) => void, options: { scope: string }) => void;
};

declare global {
  interface Window {
    FB?: FacebookSdk;
    fbAsyncInit?: () => void;
  }
}

let facebookSDKPromise: Promise<FacebookSdk> | null = null;

function createFacebookScript() {
  const script = document.createElement('script');
  script.id = 'facebook-jssdk';
  script.type = 'text/javascript';
  script.src = `https://connect.facebook.net/${getPublicConfig().facebookSdkLanguage}/sdk.js`;
  script.async = true;
  document.querySelector('head')?.appendChild(script);
}

function getFacebookSDK() {
  if (window.FB) {
    return Promise.resolve(window.FB);
  }
  if (!facebookSDKPromise) {
    facebookSDKPromise = new Promise(resolve => {
      window.fbAsyncInit = () => {
        const { facebookAppId, facebookApiVersion } = getPublicConfig();
        const sdk = window.FB;
        if (!sdk) return;
        sdk.init({
          xfbml: false,
          cookie: false,
          appId: facebookAppId,
          version: facebookApiVersion,
        });
        facebookSDKPromise = null;
        resolve(sdk);
      };

      createFacebookScript();
    });
  }

  return facebookSDKPromise;
}

export default function useLoadFacebook() {
  const [facebook, setFacebook] = useState<FacebookSdk>();

  useEffect(() => {
    let mounted = true;

    getFacebookSDK()
      .then(res => mounted && setFacebook(res));

    return () => { mounted = false; };
  }, []);

  return facebook;
}
