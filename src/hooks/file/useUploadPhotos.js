import { useCallback } from 'react';
import { ajaxService, Backend } from 'actions';
import PhotoType from 'utils/vars/commons/PhotoType';

export default function useUploadPhotos() {
  const onUpload = useCallback((type, currentPhotos, setFieldValue) => acceptedFiles => {
    const field = PhotoType.LICENCE ? 'licencePhotos' : 'profilePhotos';
    const formData = new FormData();
    formData.append('type', type);
    acceptedFiles.forEach(file => formData.append('files', file));
    ajaxService.post(Backend.UPLOAD_PHOTOS, formData)
      .then(res => setFieldValue(field, [...currentPhotos, ...res.data]));
  }, []);

  const onDelete = useCallback((values, id, setFieldValue) => {
    ajaxService.delete(Backend.UPLOAD_PHOTOS, id)
      .then(() => {
        const photos = values.photos.filter(photo => photo.id !== id);
        setFieldValue('photos', photos);
      });
  }, []);

  return {
    onUpload,
    onDelete,
  };
}
