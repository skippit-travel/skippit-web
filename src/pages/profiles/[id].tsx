import type SkipperDef from 'utils/shapes/product/skipper-def';
import useSWR from 'swr';
import type { AxiosError } from 'axios';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { paths } from 'actions/paths';
import { serverRender } from 'actions/server-render';
import useI18n from 'i18n/use-i18n';
import { toMetaDescription } from 'utils/meta';
import useBookParams from 'hooks/book/use-book-params';
import useSkipperMeInfo from 'hooks/me/use-skipper-me-info';
import { isDay, isDayRange } from 'utils/helpers/search-helpers';
import { isMissing } from 'utils/vars/commons/http';
import LayoutDefault from 'components/layout/layout-default';
import useCheckAvailability from 'hooks/book/use-check-availability';
import { transformProfile } from 'utils/transform/transform-profile';
import NotFoundComponent from 'components/general/not-found-component';
import BusinessProfile from 'components/public/product/crew/business-profile';
import { placeOption } from 'utils/helpers/location-helpers';
import type { PlaceDef } from 'utils/shapes/commons/location-shapes';
import type * as Api from 'utils/shapes/api-types';

const NO_PLACES: PlaceDef[] = [];

const SkipperPage = () => {
  const { t, locale } = useI18n();
  const router = useRouter();
  const { id } = router.query;
  const meInfo = useSkipperMeInfo(id);
  const { from: start, to: end, guests, departure: wanted, place } = useBookParams();
  const from = isDay(start) ? start : undefined;
  const to = isDayRange(from, end) ? end : undefined;
  const { availableDates, offer } = useCheckAvailability(Number(id), from, to);
  const { data: departures = NO_PLACES } = useSWR<PlaceDef[]>(typeof id === 'string' ? [paths.productCrewDepartures(id), { within: place, locale }] : null, { keepPreviousData: true });
  const { data: profileData, error } = useSWR<SkipperDef, AxiosError>(typeof id === 'string' ? [paths.productCrew(id), { locale }] : null, { keepPreviousData: true });
  const { data: reviews = [] } = useSWR<Api.ReviewResponse[]>(typeof id === 'string' ? [paths.reviews, { crew: id }] : null);
  const departure = departures.some(point => point.ref === wanted) ? wanted : departures.length === 1 ? departures[0].ref : undefined;
  const profile = profileData ? transformProfile(profileData) : undefined;

  const onBook = () => {
    router.push({
      pathname: ROUTES.BOOK_SKIPPERS(String(id)),
      query: { from, to, guests, departure },
    });
  };

  return (
    <LayoutDefault
      title={profile && t('meta.profile.title', { name: profile.name })}
      description={profile && (toMetaDescription(profile.bio) || t('meta.profile.description', { name: profile.name }))}
    >
      {isMissing(error?.response?.status) ? (
        <NotFoundComponent />
      ) : (
        <BusinessProfile
          profile={profile}
          reviews={reviews}
          meInfo={meInfo}
          from={from}
          to={to}
          departure={departure}
          guests={guests}
          availableDates={availableDates}
          departures={departures.map(placeOption)}
          offer={offer}
          onBook={onBook}
        />
      )}
    </LayoutDefault>
  );
};

SkipperPage.getInitialProps = serverRender(({ id }, locale) => [{ key: [paths.productCrew(String(id)), { locale }] }, { key: [paths.reviews, { crew: String(id) }], optional: true }], { required: true });

export default SkipperPage;
