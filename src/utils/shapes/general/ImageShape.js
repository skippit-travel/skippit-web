import PropTypes from 'prop-types';

const ImageShape = PropTypes.shape({
  alt: PropTypes.string.isRequired,
  src: PropTypes.string.isRequired,
  small: PropTypes.string,
  medium: PropTypes.string,
  large: PropTypes.string,
  thumbnail: PropTypes.string,
});

export default ImageShape;
