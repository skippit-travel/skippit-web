import api from 'actions/api';
import { paths } from 'actions/paths';
import type BookingDef from 'utils/shapes/booking-def';
import { useNotification } from 'components/general/notification';
import type * as Api from 'utils/shapes/api-types';

export type ReviewValues = Pick<Api.ReviewDto, 'rating' | 'description'>;

export default function useCreateReview(booking: BookingDef, onChanged: () => unknown) {
  const { notifyError } = useNotification();

  return async (values: ReviewValues) => {
    const review: Api.ReviewDto = { ...values, crew: { id: booking.product.id }, booking: { id: booking.id } };
    try {
      await api.post(paths.reviews, review);
    } catch {
      notifyError('ReviewForm.failed');
    }
    await onChanged();
  };
}
