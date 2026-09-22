import EXIF from 'exif-js';
const userPlaceholder = '/img/user-placeholder-160.png';
const logoPlaceholder = '/img/logo-placeholder-200.png';

export const SIZE: Record<string, number | undefined> = {
  ORIGINAL: undefined,
  THUMBNAIL: 160,
  SMALL: 320,
  MEDIUM: 960,
  LARGE: 1440,
};

export function getUserPlaceholderImage() {
  const urls: any = {};
  Object.keys(SIZE).forEach(key => (urls[key.toLowerCase()] = userPlaceholder));
  return urls;
}

export function getLogoPlaceholderImage() {
  const urls: any = {};
  Object.keys(SIZE).forEach(key => (urls[key.toLowerCase()] = logoPlaceholder));
  return urls;
}

export function extractExif(file: any) {
  return new Promise(resolve =>
    EXIF.getData(file, function (this: any) {
      const exif = {
        orientation: EXIF.getTag(this, 'Orientation'),
      };
      resolve(exif);
    })
  );
}

export async function getFormData(file: string, props: any) {
  const exif: any = await extractExif(file);

  const formData = new FormData();
  formData.append('file', file);
  formData.append('meta', JSON.stringify({ orientation: exif.orientation }));

  Object.keys(props).forEach(key => props[key] && formData.append(key, props[key]));

  return formData;
}
