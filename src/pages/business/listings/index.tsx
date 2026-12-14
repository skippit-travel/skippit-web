import useSWR from 'swr';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Plus, PlugZap } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import api from 'actions/api';
import { paths } from 'actions/paths';
import Status from 'utils/vars/commons/status';
import LayoutDefault from 'components/layout/layout-default';
import LayoutTitle from 'components/layout/layout-title';
import NoResults from 'components/general/search/no-results';
import CrewListingTeaser from 'components/business/crew-listing-teaser';
import YachtListingTeaser from 'components/business/yachts/yacht-listing-teaser';
import { primaryButtonClass, secondaryButtonClass } from 'components/general/button/button-class';
import { getSkipperEditUrl } from 'utils/helpers/listing/crew-helpers';
import useCrewListings from 'hooks/listings/use-crew-listings';
import useApiAction from 'hooks/listings/use-api-action';
import type * as Api from 'utils/shapes/api-types';

const NO_YACHTS: Api.OwnerYachtTeaserResponse[] = [];

const ListingsPage = () => {
  const { t } = useI18n();
  const router = useRouter();
  const run = useApiAction();
  const { crews, isLoading, onChangeStatus, onDelete } = useCrewListings();
  const { data: yachts = NO_YACHTS, isLoading: yachtsLoading } = useSWR<Api.OwnerYachtTeaserResponse[]>(paths.ownerYachts);

  const createYacht = async () => {
    const result = await run(api.post<Api.ListingRefResponse>(paths.ownerYachts));
    if (result.ok) await router.push(ROUTES.BUSINESS_LISTINGS_YACHT(result.data.id));
  };

  return (
    <LayoutDefault isBusinessView>
      <div className="mx-auto w-full max-w-3xl">
        <LayoutTitle title={t('business.listings.title')} />
        <div className="mb-6 flex flex-wrap gap-3">
          <button type="button" onClick={createYacht} className={primaryButtonClass}>
            <Plus className="size-4" aria-hidden />
            {t('yachts.create')}
          </button>
          <Link href={ROUTES.BUSINESS_YACHT_CONNECTIONS} className={secondaryButtonClass}>
            <PlugZap className="size-4" aria-hidden />
            {t('yachts.connections.link')}
          </Link>
        </div>
        {!isLoading && !yachtsLoading && crews.length === 0 && yachts.length === 0 && <NoResults label={t('business.listings.empty')} />}
        <div className="flex flex-col gap-4">
          {yachts.map(yacht => <YachtListingTeaser key={yacht.id} yacht={yacht} />)}
          {crews.map(crew => (
            <CrewListingTeaser
              key={crew.id}
              status={crew.status}
              name={crew.name}
              userPhoto={crew.userPhoto.small}
              edit={getSkipperEditUrl(crew.id, crew.status)}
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
