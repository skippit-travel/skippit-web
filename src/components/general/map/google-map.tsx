import { CSSProperties } from 'react';
import { getPublicConfig } from 'utils/public-config';
import loadGoogleMapsAPI from 'components/general/map/load-google-maps-api';

const DEFAULT_STYLE = { width: 350, height: 350 };

type Props = {
  lat?: number;
  lng?: number;
  markerTitle?: string;
  style?: CSSProperties;
};

const GoogleMap = ({ lat, lng, markerTitle, style }: Props) => {
  const { googleMapsApiKey } = getPublicConfig();

  const mapRef = (node: HTMLDivElement | null) => {
    if (!node || lat === undefined || lng === undefined) return;
    let detached = false;
    let marker: google.maps.Marker | undefined;
    loadGoogleMapsAPI(googleMapsApiKey).then(google => {
      if (detached) return;
      const map = new google.maps.Map(node, { center: { lat, lng }, zoom: 10 });
      if (markerTitle !== undefined) marker = new google.maps.Marker({ position: { lat, lng }, map, title: markerTitle });
    });
    return () => {
      detached = true;
      marker?.setMap(null);
    };
  };

  return <div ref={mapRef} style={style ?? DEFAULT_STYLE} />;
};

export default GoogleMap;
