import { useMemo, useState } from 'react';
import useI18n from 'i18n/useI18n';
import { useRouter } from 'next/router';
import { Permission, withAuth } from 'auth';
import useUpload from 'hooks/file/useUpload';
import { UploadType } from 'utils/vars/commons/file-vars';
import LayoutDefault from 'components/layout/LayoutDefault';
import useProfileListing from 'components/business/profile/useProfileListing';
import BusinessProfileEdit from 'components/business/profile/edit/BusinessProfileEdit';

const BusinessProfileEditPage = () => {
  const { t } = useI18n();
  const router = useRouter();
  const [editing, setEditing] = useState(undefined);
  const { onUpload, onDelete } = useUpload();
  const { step, commons, profile, goToStep, onSubmit } = useProfileListing(router, false);

  const areaGroupsOptions = useMemo(() => commons?.areaGroups
    .map(ag => ({ value: ag.id, label: t(ag.code) })) ?? [], [commons, t]);

  function onDropImage(acceptedFiles) {
    return onUpload({
      uploadType: UploadType.ACCOUNT,
      files: acceptedFiles,
    })
      .forEach(p => console.log(p));
  }
  function onDeleteImage(id) {
    return onDelete(id);
  }

  return (
    <LayoutDefault>
      <BusinessProfileEdit
        profile={profile}
        editing={editing}
        setEditing={setEditing}
        onDropImage={onDropImage}
        onDeleteImage={onDeleteImage}
        t={t}
      />
    </LayoutDefault>
  );
};

export default withAuth(BusinessProfileEditPage, [Permission.BUSINESS]);
