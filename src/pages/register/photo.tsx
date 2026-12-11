import withAuth from 'auth/with-auth';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import useSWR from 'swr';
import useI18n from 'i18n/use-i18n';
import useUpload from 'hooks/file/use-upload';
import { paths } from 'actions/paths';
import Link from 'next/link';
import { UploadType } from 'utils/vars/commons/file-vars';
import { ImageDef } from 'utils/shapes/general/image-shape';
import { getRedirect } from 'utils/helpers/router-helpers';
import { getUserPlaceholderImage } from 'utils/media-utils';
import AuthContainer from 'components/auth/auth-container';
import { authButtonClass, AuthLink } from 'components/auth/auth-components';
import UploadPhoto from 'components/settings/personal/upload-photo';

const RegisterUploadPhotoPage = () => {
  const { t } = useI18n();
  const router = useRouter();
  const { onUpload, onDelete } = useUpload();
  const { data, mutate } = useSWR<ImageDef | ''>(paths.settingsImage);
  const photo = data && data.id ? data : undefined;
  const href = getRedirect(router.query, ROUTES.HOME);

  function onUploadLocal(acceptedFiles: File[]) {
    onUpload({
      uploadType: UploadType.USER,
      files: acceptedFiles,
      onUploaded: image => mutate(image, { revalidate: false }),
    });
  }
  function onDeleteLocal() {
    if (!photo || !photo.id) return;
    onDelete(photo.id, () => mutate('', { revalidate: false }));
  }

  return (
    <AuthContainer title={t('auth.photo.title')} subtitle={t('auth.photo.subtitle')}>
      <div className="-mx-4">
        <UploadPhoto
          value={photo ? photo.small : undefined}
          placeholder={getUserPlaceholderImage().small}
          onUpload={onUploadLocal}
          onDelete={onDeleteLocal}
        />
      </div>
      <div className="mt-8 flex items-center justify-between gap-4">
        <AuthLink href={href}>{t('auth.photo.skip')}</AuthLink>
        {photo && <Link href={href} className={authButtonClass}>{t('auth.photo.done')}</Link>}
      </div>
    </AuthContainer>
  );
};

export default withAuth(RegisterUploadPhotoPage);
