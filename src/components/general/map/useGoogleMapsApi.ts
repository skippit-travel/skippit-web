import { useState, useEffect } from 'react';
import { getPublicConfig } from 'utils/public-config';
import loadGoogleMapsAPI from 'components/general/map/load-google-maps-api';

export default function useGoogleMapsApi() {
  const [google, setGoogle] = useState<any>();

  useEffect(() => {
    loadGoogleMapsAPI({ apiKey: getPublicConfig().googleMapsApiKey, libraries: ['places'] }).then(setGoogle);
  }, []);

  return google;
}
