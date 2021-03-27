import PropTypes from 'prop-types';

const LicenceShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  code: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
});

export default LicenceShape;
