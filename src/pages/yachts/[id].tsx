import useSWR from 'swr';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { paths } from 'actions/paths';
import useBookParams from 'hooks/book/use-book-params';
import { YachtDef } from 'utils/shapes/product/yacht-shape';
import Yacht from 'components/public/product/yacht/yacht';
import LayoutDefault from 'components/layout/layout-default';
import { transformYacht } from 'utils/transform/transform-yacht';
import useCheckAvailability from 'hooks/book/use-check-availability';

const BoatPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const { from, to, guests } = useBookParams();
  const { availableDates, offer } = useCheckAvailability(Number(id), from, to);
  const { data } = useSWR<YachtDef>(typeof id === 'string' ? [paths.productYacht(id), { from, to }] : null, { keepPreviousData: true });

  const onBook = () => {
    router.push({
      pathname: ROUTES.BOOK_YACHTS(String(id)),
      query: { from, to, guests },
    });
  };

  if (!data) return null;
  return (
    <LayoutDefault>
      <Yacht
        data={transformYacht(data)}
        from={from}
        to={to}
        guests={guests}
        availableDates={availableDates}
        offer={offer}
        onBook={onBook}
      />
    </LayoutDefault>
  );
};

export default BoatPage;
