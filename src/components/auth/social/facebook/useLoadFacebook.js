import { useState, useEffect } from 'react';
import { getPublicConfig } from 'utils/public-config';

let facebookSDKPromise;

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
    facebookSDKPromise = new Promise((resolve, reject) => {
      window.fbAsyncInit = () => {
        const { facebookAppId, facebookApiVersion } = getPublicConfig();
        window.FB.init({
          xfbml: false,
          cookie: false,
          appId: facebookAppId,
          version: facebookApiVersion,
        });
        facebookSDKPromise = null;
        resolve(window.FB);
      };

      createFacebookScript();
    });
  }

  return facebookSDKPromise;
}

export default function useLoadFacebook() {
  const [facebook, setFacebook] = useState();

  useEffect(() => {
    let mounted = true;

    getFacebookSDK()
      .then(res => mounted && setFacebook(res));

    return () => { mounted = false; };
  }, []);

  return facebook;
}
