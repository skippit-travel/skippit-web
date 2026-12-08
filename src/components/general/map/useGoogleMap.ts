import Globals from 'utils/Globals';
import { useRef, useState, useEffect } from 'react';
import useGoogleMapsApi from 'components/general/map/useGoogleMapsApi';
import { MapPositionDef } from 'components/general/map/map-shapes';

export default function useGoogleMap(center?: MapPositionDef) {
  const google = useGoogleMapsApi();
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<any>();
  const lat = center?.lat;
  const lng = center?.lng;

  useEffect(() => {
    if (map || !google || !mapRef.current) return;
    const initialCenter = lat && lng ? { lat, lng } : Globals.GOOGLE_MAPS_DEFAULT_CENTER;
    setMap(new google.maps.Map(mapRef.current, { center: initialCenter, zoom: 10 }));
  }, [google, map, lat, lng]);

  return { mapRef, google, map };
}
