import { useState } from 'react';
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
  const { commons, profile } = useProfileListing(router, false);

  function onBioSubmit(value) {
    ajaxService.put(Backend.BUSINESS_LISTING_PROFILE_BIO, { bio: value })
      .then(() => setEditing(undefined));
  }

  function onLanguagesSubmit(value) {
    ajaxService.put(Backend.BUSINESS_LISTING_PROFILE_LANGUAGES, { languages: value.map(val => ({ id: val.value })) })
      .then(() => setEditing(undefined));
  }

  function onAreaGroupSubmit(value) {
    ajaxService.put(Backend.BUSINESS_LISTING_PROFILE_WORKING_AREAS, { areaGroups: value.map(val => ({ id: val.value })) })
      .then(() => setEditing(undefined));
  }

  function onTagsSubmit(value) {
    ajaxService.put(Backend.BUSINESS_LISTING_PROFILE_TAGS, { tags: value.map(val => ({ id: val.value })) })
      .then(() => setEditing(undefined));
  }

  function onPhoneSubmit(value) {
    ajaxService.put(Backend.BUSINESS_LISTING_PROFILE_PHONE, { phone: value })
      .then(() => setEditing(undefined));
  }

  function onBirthSubmit(value) {
    ajaxService.put(Backend.BUSINESS_LISTING_PROFILE_BIRTH, { birthday: value })
      .then(() => setEditing(undefined));
  }

  if (!profile?.id) return null;
  return (
    <LayoutDefault>
      <BusinessProfileEdit
        commons={commons}
        profile={profile}
        editing={editing}
        setEditing={setEditing}
        onDropImage={onUpload}
        onDeleteImage={onDelete}
        onBioSubmit={onBioSubmit}
        onLanguagesSubmit={onLanguagesSubmit}
        onAreaGroupSubmit={onAreaGroupSubmit}
        onTagsSubmit={onTagsSubmit}
        onPhoneSubmit={onPhoneSubmit}
        onBirthSubmit={onBirthSubmit}
        t={t}
      />
    </LayoutDefault>
  );
};

export default withAuth(BusinessProfileEditPage, [Permission.BUSINESS]);
