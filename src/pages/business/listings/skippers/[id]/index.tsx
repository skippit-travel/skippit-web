import { useState } from 'react';
import useI18n from 'i18n/use-i18n';
import { useParams } from 'next/navigation';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import useUpload from 'hooks/file/use-upload';
import api from 'actions/api';
import { paths } from 'actions/paths';
import LayoutDefault from 'components/layout/layout-default';
import useCrewListing from 'hooks/listings/use-crew-listing';
import BusinessProfileEdit from 'components/business/profile/edit/business-profile-edit';
import { transformCrewListingView } from 'utils/transform/transform-crew-listing';
import type PhoneDef from 'utils/shapes/general/phone-def';
import type { EditOption } from 'components/business/profile/edit/autocomplete-edit';

const BusinessListingsSkippersPage = () => {
  const { t } = useI18n();
  const params = useParams();
  const id = Number(params?.id);
  const [editing, setEditing] = useState<string>();
  const { onUpload, onDelete } = useUpload();
  const { commons, listingValues, mutate } = useCrewListing(id || undefined);
  const crewView = listingValues && transformCrewListingView(listingValues, t);

  const save = (path: string, data: unknown) =>
    api.put(path, data).then(() => {
      setEditing(undefined);
      return mutate();
    });

  function onBioSubmit(value: string) {
    save(paths.businessSkipperBio(id), { bio: value });
  }

  function onLanguagesSubmit(value: EditOption[]) {
    save(paths.businessSkipperLanguages(id), { languages: value.map(val => ({ id: val.value })) });
  }

  function onRegionSubmit(value: EditOption[]) {
    save(paths.businessSkipperRegions(id), { regions: value.map(val => ({ id: val.value })) });
  }

  function onPhoneSubmit(value: PhoneDef) {
    save(paths.businessSkipperPhone(id), { phone: value });
  }

  function onBirthSubmit(value: Date | null) {
    save(paths.businessSkipperBirth(id), { birthday: value });
  }

  if (!crewView) return null;
  return (
    <LayoutDefault isBusinessView>
      <BusinessProfileEdit
        commons={commons}
        profile={crewView}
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
