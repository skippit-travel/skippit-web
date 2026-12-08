import { useSyncExternalStore } from 'react';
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

let facebook: FacebookSdk | undefined;
let requested = false;
const listeners = new Set<() => void>();

function loadFacebookSdk() {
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
    facebook = sdk;
    listeners.forEach(listener => listener());
  };

  const script = document.createElement('script');
  script.id = 'facebook-jssdk';
  script.type = 'text/javascript';
  script.src = `https://connect.facebook.net/${getPublicConfig().facebookSdkLanguage}/sdk.js`;
  script.async = true;
  document.querySelector('head')?.appendChild(script);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!requested) {
    requested = true;
    loadFacebookSdk();
  }
  return () => listeners.delete(listener);
}

export default function useLoadFacebook() {
  return useSyncExternalStore(
    subscribe,
    () => facebook,
    () => undefined
  );
}
