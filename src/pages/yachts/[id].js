import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import { useState, useEffect, useCallback } from 'react';
import Yacht from 'components/public/product/yacht/Yacht';
import LayoutDefault from 'components/layout/LayoutDefault';
import { transformYacht } from 'utils/transform/transform-yacht';
import useCheckAvailability from 'hooks/book/useCheckAvailability';

const BoatPage = () => {
  const [data, setData] = useState(null);
  const router = useRouter();
  const { id } = router.query;
  const { from, to, availableDates, offer } = useCheckAvailability(router.query.id);

  useEffect(() => {
    if (id) {
      ajaxService.get(Backend.PRODUCT_YACHTS, { path: id, from, to }).then(res => setData(transformYacht(res.data)));
    }
  }, [id, from, to]);

  const onBook = useCallback(() => {
    router.push({
      pathname: ROUTES.BOOK_YACHTS(router.query.id),
      query: router.query,
    });
  }, [router]);

  if (!data) return null;
  return (
    <LayoutDefault>
      <Yacht data={data} from={from} to={to} availableDates={availableDates} offer={offer} onBook={onBook} />
    </LayoutDefault>
  );
};

export default BoatPage;
