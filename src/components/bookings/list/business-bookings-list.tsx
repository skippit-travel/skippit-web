import useI18n from 'i18n/use-i18n';
import type BookingDef from 'utils/shapes/booking-def';
import NoResults from 'components/general/search/no-results';
import Pagination from 'components/general/search/pagination';
import showConfirmationModal from 'components/layout/modal/show-confirmation-modal';
import BusinessBookingTeaser from 'components/bookings/list/business-booking-teaser';
import styles from 'components/bookings/list/business-bookings-list.module.scss';

type Props = {
  data: BookingDef[];
  pagination: { hasMore: boolean };
  filter: string;
  onFilterChange: (filter: string) => void;
  loadMore: () => void;
  onApprove: (id: number) => unknown;
  onReject: (id: number) => unknown;
};

const BusinessBookingsList = ({ data, pagination, filter, onFilterChange, loadMore, onApprove, onReject }: Props) => {
  const { t } = useI18n();

  const _onApprove = (id: number) => {
    showConfirmationModal({
      message: t('BusinessBookingsList.approve.confirm'),
    })
      .then(() => onApprove(id))
      .catch(() => {});
  };

  const _onReject = (id: number) => {
    showConfirmationModal({
      message: t('BusinessBookingsList.approve.reject'),
    })
      .then(() => onReject(id))
      .catch(() => {});
  };

  return (
    <div>
      <div className={styles.quickFilters}>
        <button onClick={() => onFilterChange('pending')} className={`${styles.filterButton} ${filter === 'pending' ? styles.selected : ''}`}>{t('BusinessBookingsList.filters.pending')}</button>
        <button onClick={() => onFilterChange('current')} className={`${styles.filterButton} ${filter === 'current' ? styles.selected : ''}`}>{t('BusinessBookingsList.filters.current')}</button>
        <button onClick={() => onFilterChange('upcoming')} className={`${styles.filterButton} ${filter === 'upcoming' ? styles.selected : ''}`}>{t('BusinessBookingsList.filters.upcoming')}</button>
        <button onClick={() => onFilterChange('all')} className={`${styles.filterButton} ${filter === 'all' ? styles.selected : ''}`}>{t('BusinessBookingsList.filters.all')}</button>
      </div>
      {
        data.length === 0 && <NoResults label={t('BusinessBookingsList.empty')} />
      }
      {
        !!data.length && (
          <div className={styles.results}>
            {
              data.map(item => (
                <BusinessBookingTeaser
                  key={item.id}
                  id={item.id}
                  client={item.user.name ?? ''}
                  guests={item.guests ?? 0}
                  amount={item.offer.total ? item.offer.total / 100 : 0}
                  from={item.from}
                  to={item.to}
                  bookStatus={item.bookStatus ?? ''}
                  paymentStatus={item.paymentStatus ?? ''}
                  onApprove={() => _onApprove(item.id)}
                  onReject={() => _onReject(item.id)}
                />
              ))
            }
          </div>
        )
      }
      {
        pagination.hasMore && <Pagination loadMore={loadMore} />
      }
    </div>
  );
};


export default BusinessBookingsList;
