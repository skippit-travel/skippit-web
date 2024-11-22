import { useCallback } from 'react';
import { Backend, ajaxService } from 'actions';

export default function useNausysDeleteAvailabilities() {
  return useCallback(async () => {
    await ajaxService.delete(Backend.CMS_NAUSYS_AVAILABILITIES);
  }, []);
}
