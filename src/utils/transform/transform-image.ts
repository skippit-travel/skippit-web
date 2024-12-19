import { SIZE, getImageUrl } from 'utils/media-utils';
import { ImageDef } from 'utils/shapes/general/ImageShape';

export function transformImage(image: any, defaultAlt = ''): ImageDef | undefined {
  if (!image?.id) return undefined;

  const urls: any = {};
  Object.keys(SIZE)
    .forEach((key: string) => urls[key.toLowerCase()] = getImageUrl(image.filename, SIZE[key], true));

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
