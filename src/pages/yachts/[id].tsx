import useSWR from 'swr';
import type { AxiosError } from 'axios';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { paths } from 'actions/paths';
import { serverRender } from 'actions/server-render';
import useBookParams from 'hooks/book/use-book-params';
import { YachtDef } from 'utils/shapes/product/yacht-shape';
import Yacht from 'components/public/product/yacht/yacht';
import { isMissing } from 'utils/vars/commons/http';
import LayoutDefault from 'components/layout/layout-default';
import { transformYacht } from 'utils/transform/transform-yacht';
import useCheckAvailability from 'hooks/book/use-check-availability';
import NotFoundComponent from 'components/general/not-found-component';

const BoatPage = () => {
  const { t } = useI18n();
  const router = useRouter();
  const { id } = router.query;
  const { from, to, guests } = useBookParams();
  const { availableDates, offer } = useCheckAvailability(Number(id), from, to);
  const { data, error } = useSWR<YachtDef, AxiosError>(typeof id === 'string' ? [paths.productYacht(id), { from, to }] : null, { keepPreviousData: true });

  const onBook = () => {
    router.push({
      pathname: ROUTES.BOOK_YACHTS(String(id)),
      query: { from, to, guests },
    });
  };

  const yacht = data && [data.name, data.location?.name].filter(Boolean).join(', ');
  return (
    <LayoutDefault title={yacht && t('meta.yacht.title', { yacht })} description={yacht && t('meta.yacht.description', { yacht })}>
      {isMissing(error?.response?.status) ? (
        <NotFoundComponent />
      ) : (
        data && (
          <Yacht
            data={transformYacht(data)}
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

BoatPage.getInitialProps = serverRender(({ id, from, to }) => [
  { key: [paths.productYacht(encodeURIComponent(String(id))), { from, to }], required: true },
]);

export default BoatPage;
