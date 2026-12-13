import useSWR from 'swr';
import { uniqBy } from 'lodash';
import type { AxiosError } from 'axios';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { paths } from 'actions/paths';
import { serverRender } from 'actions/server-render';
import useBookParams from 'hooks/book/use-book-params';
import { asCount } from 'hooks/search-hooks';
import { isDay, isDayRange } from 'utils/helpers/search-helpers';
import { YachtDef } from 'utils/shapes/product/yacht-shape';
import Yacht from 'components/public/product/yacht/yacht';
import { isMissing } from 'utils/vars/commons/http';
import { parseDateOnly } from 'utils/date';
import LayoutDefault from 'components/layout/layout-default';
import { transformYacht } from 'utils/transform/transform-yacht';
import transformOffer from 'utils/transform/booking/transform-offer';
import NotFoundComponent from 'components/general/not-found-component';
import type * as Api from 'utils/shapes/api-types';

const detailsQuery = (locale: string, from?: string | string[], to?: string | string[], guests?: string | string[]) => ({
  locale,
  ...(isDayRange(from, to) ? { from, to } : {}),
  ...(asCount(guests) ? { guests } : {}),
});

const BoatPage = () => {
  const { t, locale } = useI18n();
  const router = useRouter();
  const { id } = router.query;
  const { from: askedFrom, to: askedTo, guests, departure } = useBookParams();
  const from = isDay(askedFrom) ? askedFrom : undefined;
  const to = from && isDay(askedTo) && from <= askedTo ? askedTo : undefined;
  const { data, error, isLoading } = useSWR<YachtDef, AxiosError>(
    typeof id === 'string' ? [paths.productYacht(id), detailsQuery(locale, router.query.from, router.query.to, router.query.guests)] : null,
    { keepPreviousData: true }
  );
  const points = uniqBy(data?.departures.map(item => item.departure) ?? [], 'ref');
  const point = points.find(item => item.ref === departure) ?? data?.trips?.[0]?.departure ?? points[0];
  const choosingReturn = !!from && !to;
  const { data: calendar } = useSWR<Api.YachtCalendarResponse>(
    typeof id === 'string' && point ? [paths.productYachtCalendar(id), { departure: point.ref, ...(choosingReturn ? { from } : {}) }] : null
  );
  const availableDates = (choosingReturn ? [from, ...(calendar?.returns ?? [])] : (calendar?.arrivals ?? [])).map(parseDateOnly);
  const trip = data?.trips?.find(item => item.departure.ref === point?.ref);
  const offer = from && to && data && !isLoading && !error ? transformOffer(trip?.offer) : undefined;

  const onBook = () => {
    router.push({
      pathname: ROUTES.BOOK_YACHTS(String(id)),
      query: { from, to, guests, departure: point?.ref },
    });
  };

  const yacht = data && [data.name, point?.name].filter(Boolean).join(', ');
  return (
    <LayoutDefault title={yacht && t('meta.yacht.title', { yacht })} description={yacht && t('meta.yacht.description', { yacht })}>
      {isMissing(error?.response?.status) ? (
        <NotFoundComponent />
      ) : (
        data &&
        point && (
          <Yacht
            data={transformYacht(data, t)}
            point={point}
            points={points}
            from={from}
            to={to}
            guests={guests}
            availableDates={availableDates}
            offer={offer}
            onBook={onBook}
          />
        )
      )}
    </LayoutDefault>
  );
};

BoatPage.getInitialProps = serverRender(
  ({ id, from, to, guests }, locale) => [{ key: [paths.productYacht(String(id)), detailsQuery(locale, from, to, guests)] }],
  { required: true }
);

export default BoatPage;
