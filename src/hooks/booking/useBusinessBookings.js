import { Backend, ajaxService } from 'actions';
import { useState, useEffect, useCallback } from 'react';

export default function useBusinessBookings() {
  const [filter, setFilter] = useState('pending');
  const [bookings, setBookings] = useState([]);
  const [pagination, setPagination] = useState({ hasMore: false, page: 0 });

  async function loadPage(quickFilter, page = 0) {
    const headers = { 'Timezone': Intl.DateTimeFormat().resolvedOptions().timeZone };
    const res = await ajaxService.get(Backend.BUSINESS_BOOKINGS, { quickFilter, page }, { headers });
    setBookings(state => [...(page === 0 ? [] : state), ...res.data.content]);
    setPagination({
      hasMore: !res.data.last,
      page: res.data.number,
    });
  }

  const onApprove = useCallback(async id => {
    const res = await ajaxService.put(Backend.BOOKINGS_APPROVE(id));
    if (filter === "all") {
      setBookings(state => state.map(booking => booking.id === id ? res.data : booking));
    }
    else {
      setBookings(state => state.filter(booking => booking.id !== id));
    }
  }, [filter]);

  const onReject = useCallback(async id => {
    const res = await ajaxService.put(Backend.BOOKINGS_REJECT(id));
    if (filter === "all") {
      setBookings(state => state.map(booking => booking.id === id ? res.data : booking));
    }
    else {
      setBookings(state => state.filter(booking => booking.id !== id));
    }
  }, [filter]);

  useEffect(() => {
    loadPage(filter);
  }, [filter]);

  return {
    bookings,
    pagination,
    filter,
    onApprove,
    onReject,
    onFilterChange: setFilter,
    loadMore: () => loadPage(filter, pagination.page + 1)
  };
}