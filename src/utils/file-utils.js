export const SIZE = {
  ORIGINAL: undefined,
  THUMBNAIL: 160,
  SMALL: 320,
  MEDIUM: 960,
  LARGE: 1440,
};

export const getImageUrl = (filename, size) => {
  if (!filename) return undefined;
  const pathToken = `/images/${filename.split('', 3).join('/')}`;
  const sizeToken = size ? `-${size}` : '';
  const extensionToken = '.jpg';
  return filename
    ? `${pathToken}/${filename}${sizeToken}${extensionToken}`
    : null;
};

export const getDocUrl = (filename) => `/docs/${filename.split('', 3).join('/')}/${filename}.pdf`;
