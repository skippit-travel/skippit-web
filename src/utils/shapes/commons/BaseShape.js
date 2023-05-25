import PropTypes from 'prop-types';
import { LocationShape } from 'utils/shapes/commons/LocationShapes';

const BaseShape = PropTypes.shape({
  latitude: PropTypes.number.isRequired,
  longitude: PropTypes.number.isRequired,
  location: LocationShape.isRequired,
});

export default BaseShape;
