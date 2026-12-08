import { useState } from 'react';
import usePages from 'hooks/use-pages';
import api from 'actions/api';
import { paths } from 'actions/paths';
import BookingDef from 'utils/shapes/booking-def';

export default function useBusinessBookings() {
  const [filter, setFilter] = useState('pending');
  const { items, hasMore, loadMore, mutate } = usePages<BookingDef>(paths.businessBookings, { quickFilter: filter });

  async function onApprove(id: number) {
    await api.put(paths.bookingApprove(id));
    await mutate();
  }

  async function onReject(id: number) {
    await api.put(paths.bookingReject(id));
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
