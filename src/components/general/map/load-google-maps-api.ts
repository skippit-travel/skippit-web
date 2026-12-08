declare global {
  interface Window {
    googleMapAPICallback?: () => void;
  }
}

type Params = { apiKey: string; libraries?: string[] };

let googleTimer: ReturnType<typeof setTimeout> | undefined;
let googlePromise: Promise<typeof google> | undefined;

function load({ apiKey, libraries }: Params) {
  const params = new URLSearchParams({ key: apiKey, callback: 'googleMapAPICallback', loading: 'async' });
  if (libraries?.length) params.set('libraries', libraries.join(','));
  const script = document.createElement('script');
  script.type = 'text/javascript';
  script.src = `https://maps.googleapis.com/maps/api/js?${params}`;
  script.async = true;
  document.querySelector('head')?.appendChild(script);
}

export default function loadGoogleMapsAPI(params: Params) {
  if (window.google) {
    return Promise.resolve(window.google);
  }

  if (!googlePromise) {
    googlePromise = new Promise((resolve, reject) => {
      window.googleMapAPICallback = () => {
        clearTimeout(googleTimer);
        googleTimer = undefined;
        resolve(window.google);
      };

      load(params);

      googleTimer = setTimeout(() => {
        if (!window.google) {
          reject(new Error('Loading google maps api over 10 seconds. Rejecting.'));
        }
      }, 10000);
    });
  }

  return googlePromise;
}
