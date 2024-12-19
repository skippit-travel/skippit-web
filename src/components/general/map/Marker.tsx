import { ReactNode } from 'react';
import useGoogleMapMarker from 'components/general/map/useGoogleMapMarker';
import { MapEventDef, MapPositionDef } from 'components/general/map/map-shapes';

type Props = {
  position: MapPositionDef;
  icon?: string;
  title?: string;
  info?: string;
  events?: MapEventDef[];
  children?: ReactNode;
};

const Marker = ({ position, icon, title, info, events, children }: Props) => {
  useGoogleMapMarker({ position, title, info, icon, events });
  if ( !children ) return null;
  return children;
};

export default Marker;
