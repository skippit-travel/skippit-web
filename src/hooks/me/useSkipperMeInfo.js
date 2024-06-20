import { useAuthenticated } from 'auth';
import { useState, useEffect } from 'react';
import { Backend, ajaxService } from 'actions';

export default function useSkipperMeInfo(skipperId) {
  const [skipperMeInfo, setSkipperMeInfo] = useState(undefined);
  const { initialized, isAuthenticated } = useAuthenticated();

  useEffect(() => {
    if (initialized && isAuthenticated && skipperId) {
      ajaxService.get(Backend.PRODUCT_CREW_USER_INFO(skipperId))
        .then(res => setSkipperMeInfo(res.data))
        .catch(() => {});
    }
  }, [skipperId, initialized, isAuthenticated]);

  return skipperMeInfo;
}