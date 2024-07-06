import { useState, useEffect } from 'react';
import { Backend, ajaxService } from 'actions';

export default function useUserBookings() {
  const [bookings, setBookings] = useState([]);
  const [pagination, setPagination] = useState({ page: 0, hasMore: false });

  async function loadPage(page = 0) {
    const headers = { 'Timezone': Intl.DateTimeFormat().resolvedOptions().timeZone };
    const res = await ajaxService.get(Backend.USER_BOOKINGS, { page }, { headers });
    setBookings(state => [...(page === 0 ? [] : state), ...res.data.content]);
    setPagination({
      page: res.data.page.number,
      hasMore: res.data.page.number < res.data.page.totalPages - 1,
    });
  }

  useEffect(() => {
    loadPage();
  }, []);

  return {
    bookings,
    pagination,
    loadMore: () => loadPage(pagination.page + 1)
  };
}