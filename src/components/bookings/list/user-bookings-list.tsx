import useI18n from 'i18n/use-i18n';
import type BookingDef from 'utils/shapes/booking-def';
import NoResults from 'components/general/search/no-results';
import Pagination from 'components/general/search/pagination';
import UserBookingTeaser from 'components/bookings/list/user-booking-teaser';
import styles from 'components/bookings/list/user-bookings-list.module.scss';

type Props = { data: BookingDef[]; pagination: { hasMore: boolean }; loadMore: () => void };

const UserBookingsList = ({ data, pagination, loadMore }: Props) => {
  const { t } = useI18n();
  return (
    <div className={styles.container}>
      {data.length === 0 && <NoResults label={t('UserBookingsList.empty')} />}
      {!!data.length &&
        data.map(item => (
          <UserBookingTeaser
            key={item.id}
            id={item.id}
            productName={item.product.name}
            guests={item.guests ?? 0}
            amount={item.offer.total ? item.offer.total / 100 : 0}
            from={item.from}
            to={item.to}
            bookStatus={item.bookStatus ?? ''}
            paymentStatus={item.paymentStatus ?? ''}
          />
        ))}
      {pagination.hasMore && <Pagination loadMore={loadMore} />}
    </div>
  );
};


export default UserBookingsList;
