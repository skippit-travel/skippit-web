import PropTypes from 'prop-types';
import { LocationDef, LocationShape } from 'utils/shapes/commons/LocationShapes';

export const CharterBaseShape = PropTypes.shape({
  latitude: PropTypes.number.isRequired,
  longitude: PropTypes.number.isRequired,
  location: LocationShape.isRequired,
});

type CharterBaseDef = {
  latitude: number;
  longitude: number;
  location: LocationDef;
};

export default CharterBaseDef;
