import PropTypes from 'prop-types';
import useGoogleMapMarker from 'components/general/map/useGoogleMapMarker';
import { MapEventShape, MapPositionShape } from 'components/general/map/map-shapes';

const Marker = ({ position, icon, title, info, events, children }) => {
  useGoogleMapMarker({ position, title, info, icon, events });
  if ( !children ) return null;
  return children;
};
Marker.propTypes = {
  position: MapPositionShape,
  icon: PropTypes.string,
  title: PropTypes.string,
  info: PropTypes.string,
  events: PropTypes.arrayOf(MapEventShape),
  children: PropTypes.node,
};

export default Marker;
