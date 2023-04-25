import PropTypes from 'prop-types';
import { UploadType } from 'utils/vars/commons/file-vars';

const ImageShape = PropTypes.shape({
  uploadType: PropTypes.oneOf(Object.values(UploadType)),
  alt: PropTypes.string.isRequired,
  src: PropTypes.string.isRequired,
  small: PropTypes.string,
  medium: PropTypes.string,
  large: PropTypes.string,
  thumbnail: PropTypes.string,
});

export default ImageShape;
