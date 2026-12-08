import { Backend, ajaxService } from 'actions';

export default function useNausysDeleteAvailabilities() {
  return async () => {
    await ajaxService.delete(Backend.CMS_NAUSYS_AVAILABILITIES);
  };
}
