import useI18n from 'i18n/use-i18n';
import type BookingDef from 'utils/shapes/booking-def';
import NoResults from 'components/general/search/no-results';
import Pagination from 'components/general/search/pagination';
import UserBookingTeaser from 'components/bookings/list/user-booking-teaser';

type Props = { data: BookingDef[]; pagination: { hasMore: boolean }; loadMore: () => void };

const UserBookingsList = ({ data, pagination, loadMore }: Props) => {
  const { t } = useI18n();
  if (!data.length) return <NoResults label={t('UserBookingsList.empty')} />;
  return (
    <div className="flex flex-col gap-3">
      {data.map(item => <UserBookingTeaser key={item.id} booking={item} />)}
      {pagination.hasMore && <Pagination loadMore={loadMore} />}
    </div>
  );
};

export default UserBookingsList;
