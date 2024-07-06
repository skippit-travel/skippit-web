import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { useCallback } from 'react';
import NoResults from 'components/general/search/NoResults';
import Pagination from 'components/general/search/Pagination';
import showConfirmationModal from 'components/layout/modal/showConfirmationModal';
import BusinessBookingTeaser from 'components/bookings/list/BusinessBookingTeaser';
import styles from 'components/bookings/list/BusinessBookingsList.module.css';

const BusinessBookingsList = ({ data = [], pagination, filter, onFilterChange, loadMore, onApprove, onReject }) => {
  const { t } = useI18n();

  const _onApprove = useCallback(id => {
    showConfirmationModal({
      message: t('BusinessBookingsList.approve.confirm'),
      confirmLabel: t('ConfirmModal.confirm'),
      cancelLabel: t('ConfirmModal.cancel'),
    })
      .then(() => onApprove(id))
      .catch(() => {});
  }, [onApprove, t]);

  const _onReject = useCallback(id => {
    showConfirmationModal({
      message: t('BusinessBookingsList.approve.reject'),
      confirmLabel: t('ConfirmModal.confirm'),
      cancelLabel: t('ConfirmModal.cancel'),
    })
      .then(() => onReject(id))
      .catch(() => {});
  }, [onReject, t]);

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
                  client={item.user.name}
                  guests={item.guests}
                  amount={item.offer.total ? item.offer.total / 100 : 0}
                  from={item.from}
                  to={item.to}
                  bookStatus={item.bookStatus}
                  paymentStatus={item.paymentStatus}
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

BusinessBookingsList.propTypes = {
  data: PropTypes.array.isRequired,
  pagination: PropTypes.shape({
    hasMore: PropTypes.bool.isRequired,
    page: PropTypes.number.isRequired,
  }).isRequired,
  filter: PropTypes.string.isRequired,
  onFilterChange: PropTypes.func.isRequired,
  loadMore: PropTypes.func.isRequired,
  onApprove: PropTypes.func.isRequired,
  onReject: PropTypes.func.isRequired,
};

export default BusinessBookingsList;