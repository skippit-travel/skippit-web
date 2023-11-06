import EXIF from 'exif-js';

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