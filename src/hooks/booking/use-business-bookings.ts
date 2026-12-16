import { useState } from 'react';
import useSWR from 'swr';
import usePages from 'hooks/use-pages';
import api, { type Page } from 'actions/api';
import { paths } from 'actions/paths';
import BookingDef from 'utils/shapes/booking-def';
import { useNotification } from 'components/general/notification';

export default function useBusinessBookings() {
  const [filter, setFilter] = useState('pending');
  const { items, hasMore, loadMore, mutate, error } = usePages<BookingDef>(paths.businessBookings, { quickFilter: filter });
  const upcoming = useSWR<Page<BookingDef>>(filter === 'pending' ? [paths.businessBookings, { quickFilter: 'upcoming', size: 3 }] : null);
  const { notifyError } = useNotification();

  async function onApprove(id: number) {
    try {
      await api.put(paths.bookingApprove(id));
    } catch {
      notifyError('BusinessBookingActions.approve.failed');
    }
    await Promise.all([mutate(), upcoming.mutate()]);
  }

  async function onReject(id: number) {
    try {
      await api.put(paths.bookingReject(id));
    } catch {
      notifyError('BusinessBookingActions.reject.failed');
    }
    await mutate();
  }

  return {
    bookings: items,
    departures: upcoming.data?.content ?? [],
    failed: !!error,
    retry: () => mutate(),
    pagination: { hasMore },
    filter,
    onApprove,
    onReject,
    onFilterChange: setFilter,
    loadMore,
  };
}
