import { useState } from 'react';
import usePages from 'hooks/use-pages';
import api from 'actions/api';
import { paths } from 'actions/paths';
import BookingDef from 'utils/shapes/booking-def';
import { useNotification } from 'components/general/notification';

export default function useBusinessBookings() {
  const [filter, setFilter] = useState('pending');
  const { items, hasMore, loadMore, mutate } = usePages<BookingDef>(paths.businessBookings, { quickFilter: filter });
  const { notifyError } = useNotification();

  async function onApprove(id: number) {
    try {
      await api.put(paths.bookingApprove(id));
    } catch {
      notifyError('BusinessBookingActions.approve.failed');
      return;
    }
    await mutate();
  }

  async function onReject(id: number) {
    try {
      await api.put(paths.bookingReject(id));
    } catch {
      notifyError('BusinessBookingActions.reject.failed');
      return;
    }
    await mutate();
  }

  return {
    bookings: items ?? [],
    pagination: { hasMore },
    filter,
    onApprove,
    onReject,
    onFilterChange: setFilter,
    loadMore,
  };
}
