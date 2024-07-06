import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import NoResults from 'components/general/search/NoResults';
import Pagination from 'components/general/search/Pagination';
import UserBookingTeaser from 'components/bookings/list/UserBookingTeaser';
import styles from 'components/bookings/list/UserBookingsList.module.css';

const UserBookingsList = ({ data = [], pagination, loadMore }) => {
  const { t } = useI18n();
  return (
    <div className={styles.container}>
      {
        data.length === 0 && <NoResults label={t('UserBookingsList.empty')} />
      }
      {
        !!data.length && data.map(item => (
          <UserBookingTeaser
            key={item.id}
            id={item.id}
            crew={item.crew.name}
            guests={item.guests}
            amount={item.offer.total ? item.offer.total / 100 : 0}
            from={item.from}
            to={item.to}
            bookStatus={item.bookStatus}
            paymentStatus={item.paymentStatus}
          />
        ))
      }
      {
        pagination.hasMore && <Pagination loadMore={loadMore} />
      }
    </div>
  );
};

UserBookingsList.propTypes = {
  data: PropTypes.array.isRequired,
  pagination: PropTypes.shape({
    hasMore: PropTypes.bool.isRequired,
    page: PropTypes.number.isRequired,
  }).isRequired,
  loadMore: PropTypes.func.isRequired,
};

export default UserBookingsList;
