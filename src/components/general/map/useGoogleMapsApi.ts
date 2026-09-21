import { useState, useEffect } from 'react';
import { getPublicConfig } from 'utils/public-config';
import loadGoogleMapsAPI from 'components/general/map/load-google-maps-api';

export default function useGoogleMapsApi() {
  const [google, setGoogle] = useState<any>();

  //
  // Load the Google Maps api
  //
  useEffect(() => {
    let isMounted = true
    loadGoogleMapsAPI({ apiKey: getPublicConfig().googleMapsApiKey, libraries: ['places'] })
      .then(google => isMounted && setGoogle(google))
    return () => { isMounted = false; };
  }, []);

  return google;
}
