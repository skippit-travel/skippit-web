export const SIZE = {
  THUMBNAIL: 160,
  SMALL: 320,
  MEDIUM: 960,
  LARGE: 1440,
};

export const getImageUrl = (filename, size) => filename ? `/images/${filename.split('', 3).join('/')}/${filename}-${size}.jpg` : null;
export const getDocUrl = (filename) => `/docs/${filename.split('', 3).join('/')}/${filename}.pdf`;
