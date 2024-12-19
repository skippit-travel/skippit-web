import { withAuth } from 'auth';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import useUpload from 'hooks/file/useUpload';
import { Backend, ajaxService } from 'actions';
import Link from 'components/general/link/Link';
import { UploadType } from 'utils/vars/commons/file-vars';
import { ImageDef } from 'utils/shapes/general/ImageShape';
import { getRedirect } from 'utils/helpers/router-helpers';
import LayoutDefault from 'components/layout/LayoutDefault';
import { getUserPlaceholderImage } from 'utils/media-utils';
import Typography from 'components/general/typography/Typography';
import UploadPhoto from 'components/settings/personal/UploadPhoto';
import styles from 'pages/register/RegisterUploadPhotoPage.module.scss';

const RegisterUploadPhotoPage = () => {
  const router = useRouter();
  const { onUpload, onDelete } = useUpload();
  const [photo, setPhoto] = useState<ImageDef>();
  const href = getRedirect(router.query, ROUTES.HOME);

  function onUploadLocal(acceptedFiles: File[]) {
    onUpload({
      uploadType: UploadType.USER,
      files: acceptedFiles,
    }).forEach(p => p.then(res => setPhoto(res.data)));
  }
  function onDeleteLocal() {
    if (!photo) return;
    onDelete(photo.id).then(() => setPhoto(undefined));
  }

  useEffect(() => {
    ajaxService.get(Backend.SETTINGS_IMAGE).then(res => setPhoto(res.data));
  }, []);

  return (
    <LayoutDefault>
      <div className={styles.overlay}>
        <div className={styles.container}>
          <Typography variant="h1" className={styles.title}>
            Upload profile photo
          </Typography>
          <UploadPhoto
            value={photo?.small}
            placeholder={getUserPlaceholderImage().small}
            onUpload={onUploadLocal}
            onDelete={onDeleteLocal}
          />
          <div className={styles.actions}>
            <Link href={href} className={styles.skip}>
              Skip
            </Link>
            {photo && (
              <Link href={href} className={styles.done}>
                Done
              </Link>
            )}
          </div>
        </div>
      </div>
    </LayoutDefault>
  );
};

export default withAuth(RegisterUploadPhotoPage);
