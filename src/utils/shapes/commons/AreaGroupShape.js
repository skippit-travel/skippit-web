import PropTypes from 'prop-types';

const AreaGroupShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  code: PropTypes.string.isRequired,
});
export default AreaGroupShape;
