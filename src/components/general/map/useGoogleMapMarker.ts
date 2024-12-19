import { useState, useEffect, useContext } from 'react';
import MapEvents from 'components/general/map/MapEvents';
import MapContext from 'components/general/map/map-context';
import { MapContextDef, MapEventDef, MapPositionDef } from 'components/general/map/map-shapes';

type UseGoogleMapMarkerProps = {
  position: MapPositionDef,
  icon?: string,
  title?: string,
  info?: string,
  events?: MapEventDef[],
};

export default function useGoogleMapMarker({ position, icon, title, info, events = [] }: UseGoogleMapMarkerProps) {
  const { google, map, infoWindow } = useContext<MapContextDef>(MapContext);
  const [initialized, setInitialized] = useState(false);
  const [marker, setMarker] = useState<any>();

  useEffect(() => {
    icon && marker?.setIcon(icon);
  }, [icon, marker]);

  useEffect(() => {
    title && marker?.setTitle(title);
  }, [title, marker]);

  useEffect(() => {
    if (info && map && marker) {
      events.push({
        name: MapEvents.Click,
        handler: () => {
          infoWindow.setContent(info);
          infoWindow.open(map, marker);
        }
      });
    }
    if (events.length > 0 && marker) {
      google.maps.event.clearInstanceListeners(marker);
      events.forEach(event => marker.addListener(event.name, event.handler));
    }
  }, [info, events, google, infoWindow, marker, map]);

  //
  // Marker Initialization
  //
  useEffect(() => {
    if ( !initialized && google && map ) {
      const marker = new google.maps.Marker({ position, map, title });
      setMarker(marker);
      setInitialized(true);
    }
  }, [initialized, google, map, title, position, events]);

  return marker;
}
