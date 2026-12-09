import useI18n from 'i18n/use-i18n';
import type BookingDef from 'utils/shapes/booking-def';
import NoResults from 'components/general/search/no-results';
import Pagination from 'components/general/search/pagination';
import showConfirmationModal from 'components/layout/modal/show-confirmation-modal';
import BusinessBookingTeaser from 'components/bookings/list/business-booking-teaser';

const FILTERS = ['pending', 'current', 'upcoming', 'all'];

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

  const confirm = (message: string, action: () => unknown) => {
    showConfirmationModal({ message })
      .then(action)
      .catch(() => {});
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
        {FILTERS.map(item => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            onClick={() => onFilterChange(item)}
            className={`h-10 shrink-0 cursor-pointer rounded-full border px-4 font-sans text-[15px] font-semibold ${filter === item ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink hover:border-ink'}`}
          >
            {t(`BusinessBookingsList.filters.${item}`)}
          </button>
        ))}
      </div>
      {data.length === 0 && <NoResults label={t('BusinessBookingsList.empty')} />}
      {data.length > 0 && (
        <div className="flex flex-col gap-3">
          {data.map(item => (
            <BusinessBookingTeaser
              key={item.id}
              booking={item}
              onApprove={() => confirm(t('BusinessBookingsList.approve.confirm'), () => onApprove(item.id))}
              onReject={() => confirm(t('BusinessBookingsList.approve.reject'), () => onReject(item.id))}
            />
          ))}
        </div>
      )}
      {pagination.hasMore && <Pagination loadMore={loadMore} />}
    </div>
  );
};

export default BusinessBookingsList;
