import PropTypes from 'prop-types';
import { useEffect } from 'react';
import Marker from 'components/general/map/Marker';
import MapContext from 'components/general/map/map-context';
import { MapConfigShape, MapEventShape, MapPositionShape } from 'components/general/map/map-shapes';
import useGoogleMap from 'components/general/map/useGoogleMap';

const DEFAULT_STYLE = { width:350, height:350 };
const DEFAULT_CONFIG = { zoom: 10 };

const Map = ({ center, children, style, fitBounds = false, config }) => {
  const { initialized, mapRef, google, map, infoWindow } = useGoogleMap({ center, config: { ...DEFAULT_CONFIG, ...config } });

  useEffect(() => {
    if (google?.maps && map && fitBounds) {
      const markers = children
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
Map.propTypes = {
  center: MapPositionShape,
  events: PropTypes.arrayOf(MapEventShape),
  fitBounds: PropTypes.bool,
  config: MapConfigShape,
  children: PropTypes.node,
  style: PropTypes.object,
};

export default Map;
