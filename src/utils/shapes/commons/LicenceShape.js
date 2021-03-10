import PropTypes from 'prop-types';

const LicenceShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  code: PropTypes.string.isRequired,
  descr: PropTypes.string.isRequired,
});

export default LicenceShape;
