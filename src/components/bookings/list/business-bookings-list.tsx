import useI18n from 'i18n/use-i18n';
import type BookingDef from 'utils/shapes/booking-def';
import NoResults from 'components/general/search/no-results';
import Pagination from 'components/general/search/pagination';
import showConfirmationModal from 'components/layout/modal/show-confirmation-modal';
import BusinessBookingTeaser from 'components/bookings/list/business-booking-teaser';
import BookingFilters from 'components/bookings/list/booking-filters';
import BookingsStatus from 'components/bookings/list/bookings-status';

const FILTERS = ['pending', 'current', 'upcoming', 'all'];

type Props = {
  data?: BookingDef[];
  departures: BookingDef[];
  failed: boolean;
  retry: () => void;
  pagination: { hasMore: boolean };
  filter: string;
  onFilterChange: (filter: string) => void;
  loadMore: () => void;
  onApprove: (id: number) => unknown;
  onReject: (id: number) => unknown;
};

const BusinessBookingsList = ({
  data,
  departures,
  failed,
  retry,
  pagination,
  filter,
  onFilterChange,
  loadMore,
  onApprove,
  onReject,
}: Props) => {
  const { t } = useI18n();
  const options = FILTERS.map(value => ({ value, label: t(`BusinessBookingsList.filters.${value}`) }));
  const confirm = (message: string, action: () => unknown) => {
    showConfirmationModal({ message }).then(action, () => {});
  };
  const bookingRow = (item: BookingDef) => (
    <BusinessBookingTeaser
      key={item.id}
      booking={item}
      onApprove={() => confirm(t('BusinessBookingsList.approve.confirm'), () => onApprove(item.id))}
      onReject={() => confirm(t('BusinessBookingsList.approve.reject'), () => onReject(item.id))}
    />
  );
  return (
    <div className="flex flex-col gap-7">
      <BookingFilters options={options} selected={filter} onSelect={onFilterChange} />
      <BookingsStatus failed={failed} loading={!data} retry={retry} />
      {data && (
        <section>
          {filter === 'pending' && data.length > 0 && (
            <h2 className="border-b border-line pb-4 font-display text-xl font-bold tracking-tight text-ink">
              {t('BusinessBookingsList.requests')}
            </h2>
          )}
          {!data.length && !failed && <NoResults label={t('BusinessBookingsList.empty')} />}
          {data.map(bookingRow)}
          {pagination.hasMore && !failed && <Pagination loadMore={loadMore} />}
        </section>
      )}
      {filter === 'pending' && departures.length > 0 && (
        <section>
          <h2 className="border-b border-line pb-4 font-display text-xl font-bold tracking-tight text-ink">
            {t('BusinessBookingsList.departures')}
          </h2>
          {departures.map(bookingRow)}
        </section>
      )}
    </div>
  );
};

export default BusinessBookingsList;
