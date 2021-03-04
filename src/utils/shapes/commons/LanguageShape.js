import PropTypes from 'prop-types';

const LanguageShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  code: PropTypes.string.isRequired,
  descr: PropTypes.string,
  iso: PropTypes.string,
});
export default LanguageShape;
