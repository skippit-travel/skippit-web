import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import ROUTES from 'utils/vars/routes';
import { Backend, ajaxService } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import BoatProfile from 'components/public/boat/BoatProfile';
import useCheckAvailability from 'hooks/buy/useCheckAvailability';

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
  const { from, to, availableDates, offer } = useCheckAvailability(router.query.id);

  const onBook = useCallback(() => {
    router.push({
      pathname: ROUTES.PAYMENTS_BOOK_BOAT,
      query: router.query,
    });
  }, [router]);

  useEffect(() => {
    ajaxService.get(Backend.YACHTS, 23)
      .then(res => res.data)
      .then(res => setData({ ...res, images: transformDummyYachtImages(res.images) }))
  }, []);

  if (!data) return null;
  return (
    <LayoutDefault>
      <BoatProfile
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