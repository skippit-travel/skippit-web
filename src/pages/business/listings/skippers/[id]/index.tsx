import { useState } from 'react';
import useI18n from 'i18n/use-i18n';
import { useParams } from 'next/navigation';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import useUpload from 'hooks/file/use-upload';
import api from 'actions/api';
import { paths } from 'actions/paths';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import ROUTES from 'utils/vars/routes';
import LayoutDefault from 'components/layout/layout-default';
import LayoutTitle from 'components/layout/layout-title';
import Breadcrumb from 'components/general/breadcrumb/breadcrumb';
import { DashboardHomeCrumb } from 'utils/breadcrumb-utils';
import {
  getAvailabilityHrefGenerator,
  getAvailabilityTextGenerator,
  getAvailabilityDefaultTextGenerator,
} from 'utils/helpers/listing/availability-helpers';
import useCrewListing from 'hooks/listings/use-crew-listing';
import BusinessProfileEdit from 'components/business/profile/edit/business-profile-edit';
import { transformCrewListingView } from 'utils/transform/transform-crew-listing';
import type PhoneDef from 'utils/shapes/general/phone-def';
import type { OptionValue } from 'components/general/inputs/select-input';
import type { PlaceDef } from 'utils/shapes/commons/location-shapes';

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

  function onLanguagesSubmit(value: OptionValue[]) {
    save(paths.businessSkipperLanguages(id), { languages: value.map(val => ({ id: val })) });
  }

  function onDepartureAreasSubmit(value: PlaceDef[]) {
    save(paths.businessSkipperDepartureAreas(id), { areas: value.map(place => place.ref) });
  }

  function onCruisingAreasSubmit(value: PlaceDef[]) {
    save(paths.businessSkipperCruisingAreas(id), { areas: value.map(place => place.ref) });
  }

  function onPhoneSubmit(value: PhoneDef) {
    save(paths.businessSkipperPhone(id), { phone: value });
  }

  function onBirthSubmit(value: string | null) {
    save(paths.businessSkipperBirth(id), { birthday: value });
  }

  if (!crewView) return null;
  return (
    <LayoutDefault isBusinessView>
      <div className="mx-auto w-full max-w-3xl">
        <Breadcrumb
          homeCrumb={DashboardHomeCrumb}
          hideCrumbs={['business', 'skippers']}
          getHrefGenerator={getAvailabilityHrefGenerator}
          getTextGenerator={getAvailabilityTextGenerator}
          getDefaultTextGenerator={getAvailabilityDefaultTextGenerator}
        />
        <div className="flex flex-wrap items-start justify-between gap-x-6">
          <LayoutTitle title={crewView.name} />
          <Link
            href={ROUTES.PROFILES_ID(id)}
            target="_blank"
            className="mt-2 inline-flex items-center gap-2 font-sans text-[15px] font-semibold text-primary no-underline hover:underline"
          >
            {t('business.listing.profile.edit.view.profile')}
            <ExternalLink className="size-4" aria-hidden />
          </Link>
        </div>
        <BusinessProfileEdit
          commons={commons}
          profile={crewView}
          editing={editing}
          setEditing={setEditing}
          onDropImage={onUpload}
          onDeleteImage={onDelete}
          onBioSubmit={onBioSubmit}
          onLanguagesSubmit={onLanguagesSubmit}
          onDepartureAreasSubmit={onDepartureAreasSubmit}
          onCruisingAreasSubmit={onCruisingAreasSubmit}
          onPhoneSubmit={onPhoneSubmit}
          onBirthSubmit={onBirthSubmit}
        />
      </div>
    </LayoutDefault>
  );
};

export default withAuth(BusinessListingsSkippersPage, [Permission.BUSINESS]);
