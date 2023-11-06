export const SIZE = {
  ORIGINAL: undefined,
  THUMBNAIL: 160,
  SMALL: 320,
  MEDIUM: 960,
  LARGE: 1440,
};

export const getImageUrl = (filename, size, includeDomain = false) => {
  if (!filename) return undefined;
  const domain = includeDomain ? `${window.location.origin}` : '';
  const pathToken = `/images/${filename.split('', 3).join('/')}`;
  const sizeToken = size ? `-${size}` : '';
  const extensionToken = '.jpg';
  return filename
    ? `${domain}${pathToken}/${filename}${sizeToken}${extensionToken}`
    : null;
};

export const getDocUrl = (filename) => `/docs/${filename.split('', 3).join('/')}/${filename}.pdf`;
