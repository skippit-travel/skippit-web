import { SIZE, getImageUrl } from 'utils/file-utils';

export function transformImage(image, defaultAlt = '') {
  if (!image) return undefined;
  return {
    uploadType: image.uploadType,
    alt: image.alt ?? defaultAlt,
    src: getImageUrl(image.filename, SIZE.ORIGINAL),
    small: getImageUrl(image.filename, SIZE.SMALL),
    medium: getImageUrl(image.filename, SIZE.MEDIUM),
    large: getImageUrl(image.filename, SIZE.LARGE),
    thumbnail: getImageUrl(image.filename, SIZE.THUMBNAIL),
  };
}

export function transformImages(images = [], defaultAlt = '') {
  return images.map(image => transformImage(image, defaultAlt));
}
