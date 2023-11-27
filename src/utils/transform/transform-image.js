import { SIZE, getImageUrl } from 'utils/media-utils';

export function transformImage(image, defaultAlt = '') {
  if (!image?.id) return undefined;

  const urls = {};
  Object.keys(SIZE)
    .forEach(key => urls[key.toLowerCase()] = getImageUrl(image.filename, SIZE[key], true));

  return {
    id: image.id,
    uploadType: image.uploadType,
    alt: image.alt ?? defaultAlt,
    ...urls
  };
}

export function transformImages(images = [], defaultAlt = '') {
  return images.map(image => transformImage(image, defaultAlt));
}
