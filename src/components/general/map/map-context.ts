import { createContext } from 'react';
import { MapContextDef } from 'components/general/map/map-shapes';

export const InitialMap = {
	initialized: false,
	google: undefined,
	map: undefined,
	infoWindow: undefined,
};

const MapContext = createContext<MapContextDef>(InitialMap);
export default MapContext;
