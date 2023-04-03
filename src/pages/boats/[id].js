import LayoutDefault from 'components/layout/LayoutDefault';
import BoatProfile from 'components/public/boat/BoatProfile';
import _data from 'components/public/boat/data.json';
import useCheckAvailability from "../../hooks/buy/useCheckAvailability";
import {useCallback} from "react";
import ROUTES from "../../utils/vars/routes";
import {useRouter} from "next/router";

const BoatPage = () => {
  const data = {
    ..._data,
    images: _data.images.map(image => image.url)
  }
  const router = useRouter();
  const { from, to, availableDates, offer } = useCheckAvailability(data.id);

  const onBook = useCallback(() => {
    router.push({
      pathname: ROUTES.PAYMENTS_BOOK_BOAT,
      query: router.query,
    });
  }, [router]);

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