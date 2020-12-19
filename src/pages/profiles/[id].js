import PropTypes from 'prop-types';
import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import useI18n from 'i18n/useI18n';
import { ajaxService, Backend } from 'actions';
import BusinessProfile from 'components/public/profile/BusinessProfile';
import ROUTES from 'utils/vars/routes';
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
        .then(res => setProfile(res.data));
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
    <div>
      {
        profile && (
          <BusinessProfile
            profile={profile}
            onBook={onBook}
            t={t}
          />
        )
      }
      {/*{*/}
      {/*  profile && reviews &&*/}
      {/*  <Reviews profile={profile.id} reviews={reviews} />*/}
      {/*}*/}
    </div>
  );
};

ProfileAccountPage.propTypes = {
};

export default ProfileAccountPage;
