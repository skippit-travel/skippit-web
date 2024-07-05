import { useState, useEffect } from 'react';
import { Backend, ajaxService } from 'actions';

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

  useEffect(() => {
    loadPage(filter);
  }, [filter]);

  return {
    bookings,
    pagination,
    filter,
    onFilterChange: setFilter,
    updateBookings: setBookings,
    loadMore: () => loadPage(filter, pagination.page + 1)
  };
}