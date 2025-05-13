import PropTypes from 'prop-types';

let googleTimer;
let googlePromise;

/**
 *
 * @param base
 * @param apiKey
 * @param client
 * @param libraries
 * @param language
 * @param version
 * @param callback
 * @returns {string}
 */
function buildGoogleMapsUrl({ base, apiKey, client, libraries, language, version, callback }) {
  let url = base;

  if (apiKey) {
    url += `?key=${apiKey}`;
  }
  if (client) {
    url += `&client=${client}`;
  }
  if (libraries && libraries.length > 0) {
    url += `&libraries=${libraries.join(',')}`;
  }
  if (language) {
    url += `&language=${language}`;
  }
  if (version) {
    url += `&v=${version}`;
  }
  if (callback) {
    url += `&callback=${callback}`;
  }

  url += `&loading=async`;

  return url;
}
buildGoogleMapsUrl.propTypes = PropTypes.shape({
  base: PropTypes.string.isRequired,
  apiKey: PropTypes.string.isRequired,
  client: PropTypes.string,
  libraries: PropTypes.arrayOf(PropTypes.string),
  language: PropTypes.string,
  version: PropTypes.string,
  callback: PropTypes.string.isRequired,
});

const LoadGoogleMapsApiShape = PropTypes.shape({
  base: PropTypes.string,
  apiKey: PropTypes.string.isRequired,
  client: PropTypes.string,
  libraries: PropTypes.arrayOf(PropTypes.string),
  language: PropTypes.string,
  version: PropTypes.string,
  callback: PropTypes.string,
});

/**
 *
 * @param params
 */
function load(params) {
  const apiUrl = buildGoogleMapsUrl({
    base: 'https://maps.googleapis.com/maps/api/js',
    callback: 'googleMapAPICallback',
    ...params,
  });

  // Asynchronously load the Google Maps script, passing in the callback reference
  // const ref = window.document.getElementsByTagName("script")[0];
  const script = document.createElement('script');
  script.type = 'text/javascript';
  script.src = apiUrl;
  script.async = true;
  document.querySelector('head')?.appendChild(script);
}
load.propTypes = LoadGoogleMapsApiShape;

/**
 *
 * @param params
 * @returns {Promise<Object>}
 */
export default function loadGoogleMapsAPI(params) {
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
loadGoogleMapsAPI.propTypes = LoadGoogleMapsApiShape;
