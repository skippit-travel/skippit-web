import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import ROUTES from 'utils/vars/routes';
import { Backend, ajaxService } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import Yacht from 'components/public/product/yacht/Yacht';
import useCheckAvailability from 'hooks/buy/useCheckAvailability';
import { transformYacht } from 'utils/transform/transform-yacht';

function transformDummyYachtImages(images) {
  return images.map(image => ({
    alt: image.alt,
    src: image.filename,
    small: image.filename,
    medium: image.filename,
    large: image.filename,
    thumbnail: image.filename,
  }));
}

const BoatPage = () => {
  const [data, setData] = useState(null);
  const router = useRouter();
  const { id } = router.query;
  const { from, to, availableDates, offer } = useCheckAvailability(router.query.id);

  console.log(from, to)

  useEffect(() => {
    ajaxService.get(Backend.YACHTS, { path: id, from, to })
      .then(res => setData(transformYacht(res.data)))
  }, [id, from, to]);

  const onBook = useCallback(() => {
    router.push({
      pathname: ROUTES.PAYMENTS_BOOK_BOAT,
      query: router.query,
    });
  }, [router]);

  if (!data) return null;
  return (
    <LayoutDefault>
      <Yacht
        data={data}
        from={from}
        to={to}
        availableDates={availableDates}
        offer={offer}
        onBook={onBook}
      />
    </LayoutDefault>
  );
};

export default BoatPage;