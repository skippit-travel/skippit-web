import { useState, useEffect } from 'react';
import { GoogleMapsApiKey } from 'utils/env-vars';
import loadGoogleMapsAPI from 'components/general/map/load-google-maps-api';

export default function useGoogleMapsApi() {
  const [google, setGoogle] = useState<any>();

  //
  // Load the Google Maps api
  //
  useEffect(() => {
    let isMounted = true
    loadGoogleMapsAPI({ apiKey: GoogleMapsApiKey, libraries: ['places'] })
      .then(google => isMounted && setGoogle(google))
    return () => { isMounted = false; };
  }, []);

  return google;
}
