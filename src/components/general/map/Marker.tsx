import useGoogleMapMarker from 'components/general/map/useGoogleMapMarker';
import { MapPositionDef } from 'components/general/map/map-shapes';

type Props = {
  position: MapPositionDef;
  title?: string;
};

const Marker = ({ position, title }: Props) => {
  useGoogleMapMarker({ position, title });
  return null;
};

export default Marker;
