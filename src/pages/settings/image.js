import { useState, useEffect } from 'react';
import useI18n from 'i18n/useI18n';
import useUpload from 'hooks/file/useUpload';
import { withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import { SIZE, getImageUrl } from 'utils/media-utils';
import { UploadType } from 'utils/vars/commons/file-vars';
import LayoutDefault from 'components/layout/LayoutDefault';
import UploadPhoto from 'components/settings/personal/UploadPhoto';

const ProfilePhotoPage = () => {
  const { t } = useI18n();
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
        onUpload={onUploadLocal}
        onDelete={onDeleteLocal}
        t={t}
      />
    </LayoutDefault>
  );
};

export default withAuth(ProfilePhotoPage);
