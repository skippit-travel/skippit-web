import { useEffect, useContext } from 'react';
import MapContext from 'components/general/map/map-context';
import { MapPositionDef } from 'components/general/map/map-shapes';

type UseGoogleMapMarkerProps = {
  position: MapPositionDef;
  title?: string;
};

export default function useGoogleMapMarker({ position: { lat, lng }, title }: UseGoogleMapMarkerProps) {
  const { google, map } = useContext(MapContext);

  useEffect(() => {
    if (!google || !map) return;
    const marker = new google.maps.Marker({ position: { lat, lng }, map, title });
    return () => marker.setMap(null);
  }, [google, map, lat, lng, title]);
}
