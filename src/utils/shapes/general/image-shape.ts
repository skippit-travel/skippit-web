import { UploadType } from 'utils/vars/commons/file-vars';

export type ImageUrls = {
  original: string,
  small: string,
  medium: string,
  large: string,
  thumbnail: string,
};

export type ImageDef = ImageUrls & {
  id: number,
  uploadType: UploadType,
  alt: string,
};
