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
import { isMissing } from 'utils/vars/commons/http';
import LayoutDefault from 'components/layout/layout-default';
import useCheckAvailability from 'hooks/book/use-check-availability';
import { transformProfile } from 'utils/transform/transform-profile';
import NotFoundComponent from 'components/general/not-found-component';
import BusinessProfile from 'components/public/product/crew/business-profile';
import type * as Api from 'utils/shapes/api-types';

type CommonLocation = Api.LocationTeaserResponse;

const SkipperPage = () => {
  const { t, locale } = useI18n();
  const router = useRouter();
  const { id } = router.query;
  const meInfo = useSkipperMeInfo(id);
  const { from, to, guests, departure } = useBookParams();
  const { availableDates, offer } = useCheckAvailability(Number(id), from, to);
  const { data: commonLocations = [] } = useSWR<CommonLocation[]>([paths.commonsLocations, { locale }]);
  const { data: profileData, error } = useSWR<SkipperDef, AxiosError>(typeof id === 'string' ? paths.productCrew(id) : null, { keepPreviousData: true });
  const { data: reviews = [] } = useSWR<Api.ReviewResponse[]>(typeof id === 'string' ? [paths.reviews, { crew: id }] : null);
  const locations = commonLocations.map(location => ({ label: location.name, value: location.code }));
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
          locations={locations}
          offer={offer}
          onBook={onBook}
        />
      )}
    </LayoutDefault>
  );
};

SkipperPage.getInitialProps = serverRender(({ id }) => [{ key: paths.productCrew(String(id)) }, { key: [paths.reviews, { crew: String(id) }], optional: true }], { required: true });

export default SkipperPage;
