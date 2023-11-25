import { useState, useEffect } from 'react';
import { Backend, ajaxService } from 'actions';
import { transformCrewListingTeaser } from 'utils/transform/transform-profile-listing';

export default function useCrewListingTeaser() {
  const [teaser, setTeaser] = useState({});

  useEffect(() => {
    let mounted = true;
    ajaxService.get(Backend.BUSINESS_LISTING_PROFILE_TEASER)
      .then(res => mounted && setTeaser(transformCrewListingTeaser(res.data)));
    return () => {
      mounted = false;
    }
  }, []);

  return teaser;
}