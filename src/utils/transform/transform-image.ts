import { ImageDef } from 'utils/shapes/general/ImageShape';

export function transformImage(image: ImageDef | null | undefined, defaultAlt = ''): ImageDef | undefined {
  if (!image?.id) return undefined;

  return { ...image, alt: image.alt ?? defaultAlt };
}

export function transformImages(images: ImageDef[] = [], defaultAlt = '') {
  return images.map(image => transformImage(image, defaultAlt));
}
