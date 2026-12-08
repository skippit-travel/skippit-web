import usePages from 'hooks/usePages';
import api, { Page, Query, paths } from 'actions/api';
import BookingDef from 'utils/shapes/BookingDef';

async function fetchInTimezone([path, query]: [string, Query]) {
  const res = await api.get<Page<BookingDef>>(path, query, { headers: { Timezone: Intl.DateTimeFormat().resolvedOptions().timeZone } });
  return res.data;
}

export default function useUserBookings() {
  const { items, hasMore, loadMore } = usePages<BookingDef>(paths.userBookings, {}, fetchInTimezone);
  return { bookings: items ?? [], pagination: { hasMore }, loadMore };
}
