import { ReactNode, CSSProperties } from 'react';
import MapContext from 'components/general/map/map-context';
import useGoogleMap from 'components/general/map/useGoogleMap';
import { MapPositionDef } from 'components/general/map/map-shapes';

const DEFAULT_STYLE = { width: 350, height: 350 };

type Props = {
  center?: MapPositionDef;
  style?: CSSProperties;
  children?: ReactNode;
};

const GoogleMap = ({ center, children, style }: Props) => {
  const { mapRef, google, map } = useGoogleMap(center);
  return (
    <MapContext.Provider value={{ google, map }}>
      <div ref={mapRef} className="google-map" style={style ?? DEFAULT_STYLE}>
        {map && children}
      </div>
    </MapContext.Provider>
  );
};

export default GoogleMap;
