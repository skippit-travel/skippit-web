import { useState } from 'react';
import BookingsStatus from 'components/bookings/list/bookings-status';
import useI18n from 'i18n/use-i18n';
import { formatDateOnly } from 'utils/date';
import type BookingDef from 'utils/shapes/booking-def';
import NoResults from 'components/general/search/no-results';
import Pagination from 'components/general/search/pagination';
import BookingFilters from 'components/bookings/list/booking-filters';
import UserBookingTeaser from 'components/bookings/list/user-booking-teaser';

type Props = { data?: BookingDef[]; pagination: { hasMore: boolean }; loadMore: () => void; failed: boolean; retry: () => void };

function tripGroup(booking: BookingDef, today: string) {
  if (
    booking.bookStatus === 'CANCELED' ||
    booking.bookStatus === 'REJECTED' ||
    booking.confirmation === 'FAILED' ||
    booking.confirmation === 'CANCELED'
  ) {
    return 'closed';
  }
  return booking.to < today ? 'past' : 'upcoming';
}

const UserBookingsList = ({ data, pagination, loadMore, failed, retry }: Props) => {
  const { t } = useI18n();
  const [filter, setFilter] = useState('all');
  const today = formatDateOnly(new Date());
  const trips = data?.filter(item => filter === 'all' || tripGroup(item, today) === filter);
  const options = ['all', 'upcoming', 'past', 'closed'].map(value => ({ value, label: t(`UserBookingsList.filters.${value}`) }));
  return (
    <div className="flex flex-col gap-6">
      <BookingFilters options={options} selected={filter} onSelect={setFilter} />
      <BookingsStatus failed={failed} loading={!trips} retry={retry} />
      {trips?.length === 0 && !failed && !pagination.hasMore && (
        <NoResults label={t(data?.length ? 'UserBookingsList.noMatch' : 'UserBookingsList.empty')} />
      )}
      {trips?.map((item, index) => <UserBookingTeaser key={item.id} booking={item} featured={index === 0} />)}
      {pagination.hasMore && !failed && (
        <div>
          {filter !== 'all' && <p className="text-center text-muted">{t('UserBookingsList.partial')}</p>}
          <Pagination loadMore={loadMore} />
        </div>
      )}
    </div>
  );
};

export default UserBookingsList;
