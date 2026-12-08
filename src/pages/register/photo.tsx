import { withAuth } from 'auth';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import useSWR from 'swr';
import useUpload from 'hooks/file/useUpload';
import { paths } from 'actions/paths';
import Link from 'next/link';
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
  const { data: photo, mutate } = useSWR<ImageDef | ''>(paths.settingsImage);
  const href = getRedirect(router.query, ROUTES.HOME);

  function onUploadLocal(acceptedFiles: File[]) {
    onUpload({
      uploadType: UploadType.USER,
      files: acceptedFiles,
    }).forEach(p => p.then(res => mutate(res.data, { revalidate: false })));
  }
  function onDeleteLocal() {
    if (!photo) return;
    onDelete(photo.id).then(() => mutate('', { revalidate: false }));
  }

  return (
    <LayoutDefault>
      <div className={styles.overlay}>
        <div className={styles.container}>
          <Typography variant="h1" className={styles.title}>
            Upload profile photo
          </Typography>
          <UploadPhoto
            value={photo ? photo.small : undefined}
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
