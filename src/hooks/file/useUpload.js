import { useCallback } from 'react';
import { Backend, ajaxService } from 'actions';
import { extractExif } from 'utils/media-utils';

export default function useUpload() {
  const onUpload = useCallback(({ owner, uploadType, files }) => {
    return files.map(file => {
      return extractExif(file)
        .then(exif => {
          const formData = new FormData();

          owner && formData.append("owner", owner);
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
  }, []);

  const onDelete = useCallback(id => {
    return ajaxService.delete(Backend.MEDIA, id);
  }, []);

  return {
    onUpload,
    onDelete,
  };
}
