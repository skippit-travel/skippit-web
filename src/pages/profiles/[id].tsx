import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { ajaxService, Backend } from 'actions';
import useBookParams from 'hooks/book/useBookParams';
import { useState, useEffect } from 'react';
import useSkipperMeInfo from 'hooks/me/useSkipperMeInfo';
import SkipperDef from 'utils/shapes/product/SkipperDef';
import { HttpResponseCode } from 'utils/vars/commons/http';
import LayoutDefault from 'components/layout/LayoutDefault';
import useCheckAvailability from 'hooks/book/useCheckAvailability';
import { transformProfile } from 'utils/transform/transform-profile';
import NotFoundComponent from 'components/general/NotFoundComponent';
import BusinessProfile from 'components/public/product/crew/BusinessProfile';
import styles from 'pages/profiles/SkipperPage.module.scss';

const SkipperPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const meInfo = useSkipperMeInfo(id);
  const [error, setError] = useState(undefined);
  const [profile, setProfile] = useState<SkipperDef | undefined>(undefined);
  const { from, to, guests, departure } = useBookParams();
  const { availableDates, offer } = useCheckAvailability(Number(id), from, to);

  const [locations, setLocations] = useState<{ label: string; value: number }[]>([]);

  useEffect(() => {
    ajaxService
      .get(Backend.COMMONS_LOCATIONS)
      .then(res => setLocations(res.data.map((location: any) => ({ label: location.name, value: location.code }))));
  }, []);

  useEffect(() => {
    if (id) {
      ajaxService
        .get(Backend.PRODUCT_CREW, id)
        .then(res => setProfile(transformProfile(res.data)))
        .catch(err => setError(err.response.status));
    }
  }, [id]);

  const onBook = () => {
    router.push({
      pathname: ROUTES.BOOK_SKIPPERS(id),
      query: { from, to, guests, departure },
    });
  };

  return (
    <LayoutDefault className={styles.skipperLayout}>
      {error === HttpResponseCode.NOT_FOUND && <NotFoundComponent />}
      {!error && (
        <BusinessProfile
          profile={profile}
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

export default SkipperPage;
