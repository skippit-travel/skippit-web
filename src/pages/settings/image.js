import { useState, useEffect } from 'react';
import { withAuth } from 'auth';
import useUpload from 'hooks/file/useUpload';
import { Backend, ajaxService } from 'actions';
import { UploadType } from 'utils/vars/commons/file-vars';
import { SIZE, getImageUrl, getUserPlaceholderImage } from 'utils/media-utils';
import LayoutDefault from 'components/layout/LayoutDefault';
import UploadPhoto from 'components/settings/personal/UploadPhoto';

const ProfilePhotoPage = () => {
  const [photo, setPhoto] = useState();
  const { onUpload, onDelete } = useUpload();

  function onUploadLocal(acceptedFiles) {
    onUpload({
      uploadType: UploadType.USER,
      files: acceptedFiles,
    })
      .forEach(p => p.then(res => setPhoto(res.data)));
  }

  function onDeleteLocal() {
    onDelete(photo?.id)
      .then(() => setPhoto(undefined));
  }

  useEffect(() => {
    ajaxService.get(Backend.SETTINGS_IMAGE)
      .then(res => setPhoto(res.data));
  }, []);

  return (
    <LayoutDefault>
      <UploadPhoto
        value={getImageUrl(photo?.filename, SIZE.small)}
        placeholder={getUserPlaceholderImage().small}
        onUpload={onUploadLocal}
        onDelete={onDeleteLocal}
      />
    </LayoutDefault>
  );
};

export default withAuth(ProfilePhotoPage);
