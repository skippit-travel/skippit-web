import { useEffect, ReactNode } from 'react';
import Marker from 'components/general/map/Marker';
import MapContext from 'components/general/map/map-context';
import useGoogleMap from 'components/general/map/useGoogleMap';
import { MapConfigDef, MapEventDef, MapPositionDef } from 'components/general/map/map-shapes';

const DEFAULT_STYLE = { width:350, height:350 };
const DEFAULT_CONFIG = { zoom: 10 };

type Props = {
  center?: MapPositionDef;
  events?: MapEventDef[];
  fitBounds?: boolean;
  config?: MapConfigDef;
  style?: any;
  children?: ReactNode;
};

const GoogleMap = ({ center, children, style, fitBounds = false, config }: Props) => {
  const { initialized, mapRef, google, map, infoWindow } = useGoogleMap({ center, config: { ...DEFAULT_CONFIG, ...config } });

  useEffect(() => {
    if (google?.maps && map && fitBounds) {
      const markers = (children as any[])
        ?.filter(child => child.type === Marker)
        .map(marker => marker.props.position);
      const bounds = new google.maps.LatLngBounds();
      markers.forEach(marker => bounds.extend(new google.maps.LatLng(marker.lat, marker.lng)));
      map.fitBounds(bounds);
    }
  }, [google, map, fitBounds, children]);

  return (
    <MapContext.Provider value={{ initialized, google, map, infoWindow }}>
      <div ref={mapRef} className="google-map" style={style ?? DEFAULT_STYLE}>
        { initialized && children }
      </div>
    </MapContext.Provider>
  );
};

export default GoogleMap;
