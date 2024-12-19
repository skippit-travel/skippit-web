import Globals from 'utils/Globals';
import { useRef, useState, useEffect, Ref } from 'react';
import useGoogleMapsApi from 'components/general/map/useGoogleMapsApi';
import { MapConfigDef, MapEventDef, MapPositionDef } from 'components/general/map/map-shapes';

const InitialMapState = {
  initialized: false,
  google: undefined,
  map: undefined,
  infoWindow: undefined,
};

const ConfigDefaults = {
  zoomControl: true,
  disableDefaultUI: false,
  disableDoubleClickZoom: false,
};

type UseGoogleMapProps = {
  center?: MapPositionDef;
  events?: MapEventDef[];
  config?: MapConfigDef;
};

type UseGoogleMapReturnProps = {
  mapRef: Ref<any>,
  initialized: boolean,
  google: any,
  map: any,
  infoWindow: any,
};

export default function useGoogleMap({ center, events, config = ConfigDefaults }: UseGoogleMapProps): UseGoogleMapReturnProps {
  const google: any = useGoogleMapsApi();
  const mapRef = useRef(document.createElement('div'));
  const [mapState, setMapState] = useState(InitialMapState);

  //
  // Initialize the map
  //
  useEffect(() => {
    let isMounted = true;
    if (!mapState.initialized && google && mapRef.current) {
      const centerLocal = ( center?.lat && center?.lng ) ? center : Globals.GOOGLE_MAPS_DEFAULT_CENTER;
      const map = new google.maps.Map(mapRef.current, { center: centerLocal, ...config });
      const infoWindow = new google.maps.InfoWindow();
      events?.forEach(event => map.addListener(event.name, event.handler));
      isMounted && setMapState({ initialized: true, google, map, infoWindow });
    }
    return () => { isMounted = false; };
    // Ignore config, events and center props in dependencies,
    // since we don't care to update the map, we only initialize once.
    // eslint-disable-next-line
  }, [mapState.initialized, google, mapRef]);

  return {
    mapRef,
    initialized: mapState.initialized,
    google: mapState.google,
    map: mapState.map,
    infoWindow: mapState.infoWindow,
  };
}
