import usePages from 'hooks/use-pages';
import api, { Page, Query } from 'actions/api';
import { paths } from 'actions/paths';
import BookingDef from 'utils/shapes/booking-def';

async function fetchInTimezone([path, query]: [string, Query]) {
  const res = await api.get<Page<BookingDef>>(path, query, { headers: { Timezone: Intl.DateTimeFormat().resolvedOptions().timeZone } });
  return res.data;
}

export default function useUserBookings() {
  const { items, hasMore, loadMore, error, mutate } = usePages<BookingDef>(paths.userBookings, {}, fetchInTimezone);
  return { bookings: items, failed: !!error, retry: mutate, pagination: { hasMore }, loadMore };
}
