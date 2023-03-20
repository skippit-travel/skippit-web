import EXIF from 'exif-js';
import { Backend, ajaxService } from 'actions';

function extractExif(file) {
  return new Promise(resolve => EXIF.getData(file, function() {
    const exif = {
      orientation: EXIF.getTag(this, "Orientation"),
    };
    resolve(exif);
  }))
}

export default function useUpload() {
  function onUpload({ uploadType, files }) {
    return files.map(file => {
      return extractExif(file)
        .then(exif => {
          const formData = new FormData();

          formData.append('uploadType', uploadType);
          formData.append('file', file);
          formData.append('meta', JSON.stringify({ orientation: exif.orientation }));

          const config = {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          };

          return ajaxService.post(Backend.MEDIA, formData, config);
        });
    });
  }

  function onDelete(id) {
    return ajaxService.delete(Backend.MEDIA, id);
  }

  return {
    onUpload,
    onDelete,
  };
}
