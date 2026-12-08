import { createContext } from 'react';
import { MapContextDef } from 'components/general/map/map-shapes';

const MapContext = createContext<MapContextDef>({ google: undefined, map: undefined });
export default MapContext;
