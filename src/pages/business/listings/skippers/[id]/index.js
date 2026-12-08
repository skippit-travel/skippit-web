import { useState } from 'react';
import { useParams } from 'next/navigation';
import { Permission, withAuth } from 'auth';
import useUpload from 'hooks/file/useUpload';
import api from 'actions/api';
import { paths } from 'actions/paths';
import LayoutDefault from 'components/layout/LayoutDefault';
import useCrewListing from 'components/business/profile/useCrewListing';
import BusinessProfileEdit from 'components/business/profile/edit/BusinessProfileEdit';

const BusinessListingsSkippersPage = () => {
  const { id } = useParams();
  const [editing, setEditing] = useState(undefined);
  const { onUpload, onDelete } = useUpload();
  const { commons, crew, mutate } = useCrewListing(id, false);

  const save = (path, data) =>
    api.put(path, data).then(() => {
      setEditing(undefined);
      return mutate();
    });

  function onBioSubmit(value) {
    save(paths.businessSkipperBio(id), { bio: value });
  }

  function onLanguagesSubmit(value) {
    save(paths.businessSkipperLanguages(id), { languages: value.map(val => ({ id: val.value })) });
  }

  function onRegionSubmit(value) {
    save(paths.businessSkipperRegions(id), { regions: value.map(val => ({ id: val.value })) });
  }

  function onPhoneSubmit(value) {
    save(paths.businessSkipperPhone(id), { phone: value });
  }

  function onBirthSubmit(value) {
    save(paths.businessSkipperBirth(id), { birthday: value });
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
        onRegionSubmit={onRegionSubmit}
        onPhoneSubmit={onPhoneSubmit}
        onBirthSubmit={onBirthSubmit}
      />
    </LayoutDefault>
  );
};

export default withAuth(BusinessListingsSkippersPage, [Permission.BUSINESS]);
