import { useAuthenticated } from 'auth';
import { useState, useEffect } from 'react';
import { Backend, ajaxService } from 'actions';

export default function useSkipperMeInfo(skipperId) {
  const [skipperMeInfo, setSkipperMeInfo] = useState(undefined);
  const { initialized, isAuthenticated } = useAuthenticated();

  useEffect(() => {
    if (initialized && isAuthenticated && skipperId) {
      ajaxService
        .get(Backend.PRODUCT_CREW_ME_INFO(skipperId), null, { showLoading: false })
        .then(res => setSkipperMeInfo(res.data))
        .catch(() => {});
    } else {
      setSkipperMeInfo(undefined);
    }
  }, [skipperId, initialized, isAuthenticated]);

  return skipperMeInfo;
}
