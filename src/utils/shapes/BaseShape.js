import PropTypes from 'prop-types';

const BaseShape = PropTypes.shape({
  location: PropTypes.string.isRequired,
  latitude: PropTypes.number.isRequired,
  longitude: PropTypes.number.isRequired,
});
export default BaseShape;
