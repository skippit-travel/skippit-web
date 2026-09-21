import { useState, useEffect } from 'react';
import { getPublicConfig } from 'utils/public-config';

let facebookSDKPromise;

/**
 * Asynchronously load the Facebook js sdk Maps script
 *
 */
function createFacebookScript() {
  const script = document.createElement('script');
  script.id = 'facebook-jssdk';
  script.type = 'text/javascript';
  script.src = `https://connect.facebook.net/${getPublicConfig().facebookSdkLanguage}/sdk.js`;
  script.async = true;
  document.querySelector('head')?.appendChild(script);
}

/**
 * Get the facebook sdk object
 *
 * @returns {Promise<Object>}
 */
function getFacebookSDK() {
  if (window.FB) {
    return Promise.resolve(window.FB);
  }
  if (!facebookSDKPromise) {
    facebookSDKPromise = new Promise((resolve, reject) => {
      // Set callback for facebook in window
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

      // Begin loading facebook sdk
      createFacebookScript();
    });
  }

  return facebookSDKPromise;
}

/**
 *
 * @returns {Object}
 */
export default function useLoadFacebook() {
  const [facebook, setFacebook] = useState(window.FB);

  useEffect(() => {
    let mounted = true;

    getFacebookSDK()
      .then(res => mounted && setFacebook(res));

    return () => { mounted = false; };
  }, []);

  return facebook;
}
