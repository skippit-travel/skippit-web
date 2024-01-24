import PropTypes from 'prop-types';
import { UploadType } from 'utils/vars/commons/file-vars';

const ImageShape = PropTypes.shape({
  uploadType: PropTypes.oneOf(Object.values(UploadType)),
  alt: PropTypes.string,
  // src: PropTypes.string.isRequired,
  original: PropTypes.string.isRequired,
  small: PropTypes.string.isRequired,
  medium: PropTypes.string.isRequired,
  large: PropTypes.string.isRequired,
  thumbnail: PropTypes.string.isRequired,
});

export default ImageShape;
