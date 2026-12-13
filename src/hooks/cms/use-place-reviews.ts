import useSWR from 'swr';
import useI18n from 'i18n/use-i18n';
import api, { isAxiosError } from 'actions/api';
import { paths } from 'actions/paths';
import { trackLoading } from 'components/general/loading/loading-store';
import { useNotification } from 'components/general/notification';
import type * as Api from 'utils/shapes/api-types';

const NO_REVIEWS: Api.AdminPlaceReviewResponse[] = [];

export default function usePlaceReviews() {
  const { t } = useI18n();
  const { enqueueNotification } = useNotification();
  const { data: reviews = NO_REVIEWS, mutate } = useSWR<Api.AdminPlaceReviewResponse[]>(paths.adminPlaceReviews);

  const decide = async (id: number, decision: Api.PlaceReviewDecision) => {
    try {
      await trackLoading(api.put(paths.adminPlaceReview(id), decision));
    } catch (error) {
      const message = isAxiosError<{ message?: string }>(error) ? error.response?.data?.message : undefined;
      enqueueNotification(message ?? t('admin.placeReviews.failed'), { variant: 'error' });
    }
    await mutate();
  };

  return { reviews, decide };
}
