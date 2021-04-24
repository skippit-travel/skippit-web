import { useMemo, useState } from 'react';
import useI18n from 'i18n/useI18n';
import { useRouter } from 'next/router';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import useUpload from 'hooks/file/useUpload';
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

  function onBioSubmit(value) {
    ajaxService.put(Backend.BUSINESS_LISTING_PROFILE_BIO, { bio: value })
      .then(() => setEditing(undefined));
  }

  function onLanguagesSubmit() {
    setEditing(undefined);
  }

  function onAreaGroupSubmit() {
    setEditing(undefined);
  }

  function onTagsSubmit() {
    setEditing(undefined);
  }

  if (!profile?.name) return null;
  return (
    <LayoutDefault>
      <BusinessProfileEdit
        profile={profile}
        editing={editing}
        setEditing={setEditing}
        onDropImage={onUpload}
        onDeleteImage={onDelete}
        onBioSubmit={onBioSubmit}
        onLanguagesSubmit={onLanguagesSubmit}
        onAreaGroupSubmit={onAreaGroupSubmit}
        onTagsSubmit={onTagsSubmit}
        t={t}
      />
    </LayoutDefault>
  );
};

export default withAuth(BusinessProfileEditPage, [Permission.BUSINESS]);
