import { useState, useEffect, useCallback } from 'react';
import { Backend, ajaxService } from 'actions';
import useUpload from 'hooks/file/useUpload';
import { UploadType } from 'utils/vars/commons/file-vars';

export default function useUserPhoto() {
  const [userPhoto, setUserPhoto] = useState();
  const { onUpload, onDelete } = useUpload();

  const onUploadUserPhoto = useCallback((acceptedFiles) => {
    onUpload({
      uploadType: UploadType.USER,
      files: acceptedFiles,
    })
      .forEach(p => p.then(res => setUserPhoto(res.data)));
  }, [onUpload]);

  const onDeleteUserPhoto = useCallback(() => {
    onDelete(userPhoto?.id)
      .then(() => setUserPhoto(undefined));
  }, [userPhoto?.id, onDelete]);

  useEffect(() => {
    ajaxService.get(Backend.SETTINGS_IMAGE)
      .then(res => setUserPhoto(res.data));
  }, []);

  return {
    userPhoto,
    onUploadUserPhoto,
    onDeleteUserPhoto,
  };
}