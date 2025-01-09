import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import useBookParams from 'hooks/book/useBookParams';
import { useState, useEffect, useCallback } from 'react';
import Yacht from 'components/public/product/yacht/Yacht';
import { YachtDef } from 'utils/shapes/product/YachtShape';
import LayoutDefault from 'components/layout/LayoutDefault';
import { transformYacht } from 'utils/transform/transform-yacht';
import useCheckAvailability from 'hooks/book/useCheckAvailability';

const BoatPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const { from, to, guests } = useBookParams();
  const { availableDates, offer } = useCheckAvailability(Number(id), from, to);
  const [data, setData] = useState<YachtDef | null>(null);

  useEffect(() => {
    if (id) {
      ajaxService.get(Backend.PRODUCT_YACHTS, { path: id, from, to }).then(res => setData(transformYacht(res.data)));
    }
  }, [id, from, to]);

  const onBook = useCallback(() => {
    router.push({
      pathname: ROUTES.BOOK_YACHTS(id),
      query: { from, to, guests },
    });
  }, [id, from, to, guests, router]);

  if (!data) return null;
  return (
    <LayoutDefault>
      <Yacht data={data} from={from} to={to} guests={guests} availableDates={availableDates} offer={offer} onBook={onBook} />
    </LayoutDefault>
  );
};

export default BoatPage;
