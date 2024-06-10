import { useState } from 'react';
import useI18n from 'i18n/useI18n';
import { useParams } from 'next/navigation';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import useUpload from 'hooks/file/useUpload';
import LayoutDefault from 'components/layout/LayoutDefault';
import useCrewListing from 'components/business/profile/useCrewListing';
import BusinessProfileEdit from 'components/business/profile/edit/BusinessProfileEdit';

const BusinessListingsSkippersPage = () => {
  const { t } = useI18n();
  const { id } = useParams();
  const [editing, setEditing] = useState(undefined);
  const { onUpload, onDelete } = useUpload();
  const { commons, crew } = useCrewListing(id, false);

  function onBioSubmit(value) {
    ajaxService.put(Backend.BUSINESS_LISTINGS_SKIPPERS_BIO(id), { bio: value })
      .then(() => setEditing(undefined));
  }

  function onLanguagesSubmit(value) {
    ajaxService.put(Backend.BUSINESS_LISTINGS_SKIPPERS_LANGUAGES(id), { languages: value.map(val => ({ id: val.value })) })
      .then(() => setEditing(undefined));
  }

  function onAreaGroupSubmit(value) {
    ajaxService.put(Backend.BUSINESS_LISTINGS_SKIPPERS_WORKING_AREAS(id), { areaGroups: value.map(val => ({ id: val.value })) })
      .then(() => setEditing(undefined));
  }

  function onTagsSubmit(value) {
    ajaxService.put(Backend.BUSINESS_LISTINGS_SKIPPERS_TAGS(id), { tags: value.map(val => ({ id: val.value })) })
      .then(() => setEditing(undefined));
  }

  function onPhoneSubmit(value) {
    ajaxService.put(Backend.BUSINESS_LISTINGS_SKIPPERS_PHONE(id), { phone: value })
      .then(() => setEditing(undefined));
  }

  function onBirthSubmit(value) {
    ajaxService.put(Backend.BUSINESS_LISTINGS_SKIPPERS_BIRTH(id), { birthday: value })
      .then(() => setEditing(undefined));
  }

  if (!crew?.id) return null;
  return (
    <LayoutDefault isBusinessView>
      <BusinessProfileEdit
        commons={commons}
        profile={crew}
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

export default withAuth(BusinessListingsSkippersPage, [Permission.BUSINESS]);
