import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import useI18n from 'i18n/useI18n';
import { ajaxService, Backend } from 'actions';
import ROUTES from 'utils/vars/routes';
import { HttpResponseCode } from 'utils/vars/commons/http';
import { transformProfile } from 'utils/transform/transform-profile';
import useCheckAvailability from 'hooks/buy/useCheckAvailability';
import LayoutDefault from 'components/layout/LayoutDefault';
import NotFoundComponent from 'components/general/NotFoundComponent';
import BusinessProfile from 'components/public/product/crew/BusinessProfile';
// import { Reviews } from 'components/review';

const ProfileAccountPage = () => {
  const { t } = useI18n();
  const router = useRouter();
  const { id } = router.query;
  const [error, setError] = useState(undefined);
  const [profile, setProfile] = useState(undefined);
  const [userInfo, setUserInfo] = useState(undefined);
  // const [reviews, setReviews] = useState(undefined);
  const { from, to, guests, availableDates, offer } = useCheckAvailability(id);

  useEffect(() => {
    if (id) {
      ajaxService.get(Backend.PRODUCT_CREW, id)
        .then(res => setProfile(transformProfile(res.data)))
        .catch(err => setError(err.response.status));
      ajaxService.get(Backend.PRODUCT_CREW_USER_INFO(id))
        .then(res => setUserInfo(res.data))
        .catch(() => {});
      // ajaxService.get(Backend.REVIEWS, {profile:id})
      //   .then(res => setReviews(res));
    }
  }, [id]);

  const onBook = useCallback(() => {
    router.push({
      pathname: ROUTES.PAYMENTS_BOOK_SKIPPER,
      query: router.query,
    });
  }, [router]);

  return (
    <LayoutDefault>
      {error === HttpResponseCode.NOT_FOUND && (
        <NotFoundComponent />
      )}
      {!error && (
        <BusinessProfile
          profile={profile}
          userInfo={userInfo}
          from={from}
          to={to}
          guests={guests}
          availableDates={availableDates}
          offer={offer}
          onBook={onBook}
          t={t}
        />
      )}
      {/*{*/}
      {/*  profile && reviews &&*/}
      {/*  <Reviews profile={profile.id} reviews={reviews} />*/}
      {/*}*/}
    </LayoutDefault>
  );
};

ProfileAccountPage.propTypes = {
};

export default ProfileAccountPage;
