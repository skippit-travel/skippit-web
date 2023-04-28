import { createContext } from 'react';

export const InitialMap = {
	initialized: false,
	google: undefined,
	map: undefined,
	infoWindow: undefined,
};

const MapContext = createContext(InitialMap);
export default MapContext;
