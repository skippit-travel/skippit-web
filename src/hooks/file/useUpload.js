import { Backend, ajaxService } from 'actions';
import EXIF from "exif-js";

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

          return ajaxService.post(Backend.MEDIA, formData);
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
