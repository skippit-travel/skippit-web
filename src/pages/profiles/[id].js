import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import useI18n from 'i18n/useI18n';
import { ajaxService, Backend } from 'actions';
import ROUTES from 'utils/vars/routes';
import { transformProfile } from 'utils/transform/transform-profile';
import LayoutDefault from 'components/layout/LayoutDefault';
import BusinessProfile from 'components/public/profile/BusinessProfile';
// import { Reviews } from 'components/review';

const ProfileAccountPage = () => {
  const router = useRouter();
  const { t } = useI18n();
  const { id } = router.query;
  const [profile, setProfile] = useState(undefined);
  // const [reviews, setReviews] = useState(undefined);

  useEffect(() => {
    if (id) {
      ajaxService.get(Backend.SEARCH_BUSINESS_ACCOUNTS, id)
        .then(res => setProfile(transformProfile(res.data)));
      // ajaxService.get(Backend.REVIEWS, {profile:id})
      //   .then(res => setReviews(res));
    }
  }, [id]);

  const onBook = useCallback(() => {
    router.push({
      pathname: ROUTES.PAYMENTS_BOOK_ACCOUNT,
      query: {
        ...router.query,
        profile: profile.id,
      },
    });
  }, [router]);

  return (
    <LayoutDefault>
      <BusinessProfile
        profile={profile}
        onBook={onBook}
        t={t}
      />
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
