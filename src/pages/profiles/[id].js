import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { ajaxService, Backend } from 'actions';
import { useState, useEffect, useCallback } from 'react';
import useSkipperMeInfo from 'hooks/me/useSkipperMeInfo';
import { HttpResponseCode } from 'utils/vars/commons/http';
import LayoutDefault from 'components/layout/LayoutDefault';
import useCheckAvailability from 'hooks/book/useCheckAvailability';
import { transformProfile } from 'utils/transform/transform-profile';
import NotFoundComponent from 'components/general/NotFoundComponent';
import BusinessProfile from 'components/public/product/crew/BusinessProfile';
// import { Reviews } from 'components/review';
import styles from 'pages/profiles/SkipperPage.module.scss';

const SkipperPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const meInfo = useSkipperMeInfo(id);
  const [error, setError] = useState(undefined);
  const [profile, setProfile] = useState(undefined);
  // const [reviews, setReviews] = useState(undefined);
  const { from, to, guests, availableDates, offer } = useCheckAvailability(id);

  useEffect(() => {
    if (id) {
      ajaxService
        .get(Backend.PRODUCT_CREW, id)
        .then(res => setProfile(transformProfile(res.data)))
        .catch(err => setError(err.response.status));
      // ajaxService.get(Backend.REVIEWS, {profile:id})
      //   .then(res => setReviews(res));
    }
  }, [id]);

  const onBook = useCallback(() => {
    router.push({
      pathname: ROUTES.BOOK_SKIPPERS(id),
      query: { from, to, guests },
    });
  }, [id, from, to, guests, router]);

  return (
    <LayoutDefault className={styles.skipperLayout}>
      {error === HttpResponseCode.NOT_FOUND && <NotFoundComponent />}
      {!error && (
        <BusinessProfile
          profile={profile}
          meInfo={meInfo}
          from={from}
          to={to}
          guests={guests}
          availableDates={availableDates}
          offer={offer}
          onBook={onBook}
        />
      )}
      {/*{*/}
      {/*  profile && reviews &&*/}
      {/*  <Reviews profile={profile.id} reviews={reviews} />*/}
      {/*}*/}
    </LayoutDefault>
  );
};

export default SkipperPage;
