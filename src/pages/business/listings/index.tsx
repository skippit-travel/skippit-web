import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import Status from 'utils/vars/commons/status';
import LayoutDefault from 'components/layout/layout-default';
import LayoutTitle from 'components/layout/layout-title';
import NoResults from 'components/general/search/no-results';
import CrewListingTeaser from 'components/business/crew-listing-teaser';
import { getSkipperListingUrl } from 'utils/helpers/listing/crew-helpers';
import useCrewListings from 'hooks/listings/use-crew-listings';

const ListingsPage = () => {
  const { t } = useI18n();
  const { crews, isLoading, onChangeStatus, onDelete } = useCrewListings();
  return (
    <LayoutDefault isBusinessView>
      <div className="mx-auto w-full max-w-3xl">
        <LayoutTitle title={t('business.listings.title')} />
        {!isLoading && crews.length === 0 && <NoResults label={t('business.listings.empty')} />}
        <div className="flex flex-col gap-4">
          {crews.map(crew => (
            <CrewListingTeaser
              key={crew.id}
              status={crew.status}
              name={crew.name}
              userPhoto={crew.userPhoto.small}
              edit={crew.status === Status.DRAFT ? getSkipperListingUrl(crew.id) : ROUTES.BUSINESS_LISTINGS_SKIPPERS(crew.id)}
              availability={ROUTES.LISTING_CREW_AVAILABILITY(crew.id)}
              preview={ROUTES.PROFILES_ID(crew.id)}
              onChangeStatus={(status: Status) => onChangeStatus(crew.id, status)}
              onDelete={() => onDelete(crew.id)}
            />
          ))}
        </div>
      </div>
    </LayoutDefault>
  );
};

export default withAuth(ListingsPage, [Permission.BUSINESS]);
