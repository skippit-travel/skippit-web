import EXIF from 'exif-js';
const userPlaceholder = '/img/user-placeholder-160.png';
const logoPlaceholder = '/img/logo-placeholder-200.png';

export const SIZE = {
    ORIGINAL: undefined,
    THUMBNAIL: 160,
    SMALL: 320,
    MEDIUM: 960,
    LARGE: 1440,
};

export function getUserPlaceholderImage() {
    const urls = {};
    Object.keys(SIZE)
      .forEach(key => urls[key.toLowerCase()] = userPlaceholder);
    return urls;
}

export function getLogoPlaceholderImage() {
    const urls = {};
    Object.keys(SIZE)
      .forEach(key => urls[key.toLowerCase()] = logoPlaceholder);
    return urls;
}

export const getImageUrl = (filename, size, includeDomain = false) => {
    if (!filename) return undefined;
    const domain = includeDomain ? `${window.location.origin}` : '';
    const pathToken = `/images/${filename.split('', 3).join('/')}`;
    const sizeToken = size ? `-${size}` : '';
    const extensionToken = '.jpg';
    return `${domain}${pathToken}/${filename}${sizeToken}${extensionToken}`;
};

export const getDocUrl = (filename) => `/docs/${filename.split('', 3).join('/')}/${filename}.pdf`;

export function extractExif(file) {
    return new Promise(resolve => EXIF.getData(file, function() {
        const exif = {
            orientation: EXIF.getTag(this, "Orientation"),
        };
        resolve(exif);
    }))
}

export async function getFormData(file, props) {
    const exif = await extractExif(file);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('meta', JSON.stringify({ orientation: exif.orientation }));

    Object.keys(props)
        .forEach(key => props[key] && formData.append(key, props[key]))

    return formData;
}