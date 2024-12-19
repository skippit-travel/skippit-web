import PropTypes from 'prop-types';
import { UploadType } from 'utils/vars/commons/file-vars';

export type ImageDef = {
  id: number,
  uploadType: UploadType,
  alt: string,
  original: string,
  small: string,
  medium: string,
  large: string,
  thumbnail: string,
};

const ImageShape = PropTypes.shape({
  uploadType: PropTypes.oneOf(Object.values(UploadType)),
  alt: PropTypes.string,
  original: PropTypes.string,
  small: PropTypes.string,
  medium: PropTypes.string,
  large: PropTypes.string,
  thumbnail: PropTypes.string,
});

export default ImageShape;
