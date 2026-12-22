import useI18n from 'i18n/use-i18n';
import { ComponentProps, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useRouter } from 'next/router';
import Product from 'utils/vars/product';
import { equalDateNoTime, formatDateOnly, parseDateOnly } from 'utils/date';
import { exceedsCapacity, getBookEnabled } from 'utils/helpers/booking-helpers';
import Modal from 'components/layout/modal/modal';
import DateRangePicker, { DateRange } from 'components/general/inputs/date-range-picker';
import ProductAvailabilityForm from 'components/public/product/product-availability-form';

const ProductAvailabilityWidgetMobile = (props: ComponentProps<typeof ProductAvailabilityForm>) => {
  const { type, from, to, departure, guests, maxGuests, availableDates, offer, meInfo, instant, onBook } = props;
  const { t, formatCurrency, formatDate } = useI18n();
  const router = useRouter();
  const isBookEnabled = getBookEnabled(!!offer, meInfo?.isOwner);
  const bookLabel = t(`BusinessProfileCheckAvailabilityMobile.${instant ? 'instant' : 'request'}`);
  const [datesOpen, setDatesOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const marina = props.departures?.find(option => option.value === departure);
  const summary = [marina?.label, guests && t('yacht.capacity.guests', { smart_count: guests })].filter(Boolean).join(' · ');

  function onBookLocal() {
    if (from && to && guests && (type !== Product.SKIPPER || departure)) {
      onBook();
      return;
    }
    setFormOpen(true);
  }

  function onRangeChange([rangeFrom, rangeTo]: DateRange) {
    router.push({
      query: {
        ...router.query,
        ...(departure ? { departure } : {}),
        from: rangeFrom && formatDateOnly(rangeFrom),
        to: rangeTo && formatDateOnly(rangeTo),
      },
    });
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] font-sans text-body sm:px-6 lg:hidden">
      <button
        type="button"
        onClick={() => setFormOpen(true)}
        className="mb-3 flex w-full cursor-pointer items-center justify-between gap-3 border-b border-line pb-2.5 text-sm text-ink"
      >
        <span className="truncate text-muted">{summary}</span>
        <span className="flex shrink-0 items-center gap-1 font-bold">
          {t('BookingDetailsContent.trip')}
          <ChevronRight size={15} aria-hidden="true" />
        </span>
      </button>
      <div className="flex items-center justify-between gap-2">
        <DateRangePicker
          value={[from ? parseDateOnly(from) : null, to ? parseDateOnly(to) : null]}
          onChange={onRangeChange}
          open={datesOpen}
          onOpenChange={setDatesOpen}
          disablePast
          isDayDisabled={day => !availableDates.some(availableDay => equalDateNoTime(day, availableDay))}
          singleTrigger
          renderTrigger={() => (
            <button type="button" className="min-w-0 cursor-pointer border-0 bg-transparent p-0 text-left font-sans">
              {offer === undefined && !(from && to) && (
                <span className="text-[15px] font-semibold text-primary underline">
                  {t('BusinessProfileCheckAvailabilityMobile.add-dates')}
                </span>
              )}
              {offer === null && (
                <span className="text-[15px] font-semibold text-danger">
                  {exceedsCapacity(guests, maxGuests)
                    ? t('BusinessProfileCheckAvailability.guests.max', { smart_count: maxGuests })
                    : t('BusinessProfileCheckAvailabilityMobile.not-available')}
                </span>
              )}
              {offer && <span className="block font-display text-lg font-bold text-ink">{formatCurrency(offer.total)}</span>}
              {offer !== null && from && to && (
                <span className="block text-sm text-muted underline">{`${formatDate(parseDateOnly(from), 'd MMM')} – ${formatDate(parseDateOnly(to), 'd MMM')}`}</span>
              )}
            </button>
          )}
        />
        <button
          type="button"
          onClick={onBookLocal}
          disabled={!isBookEnabled}
          className="min-h-12 max-w-[55%] cursor-pointer rounded-control border-0 bg-primary px-5 font-sans text-[15px] font-semibold text-white hover:bg-primary-hover disabled:cursor-default disabled:bg-tint-strong disabled:text-muted"
        >
          {bookLabel}
        </button>
      </div>
      <Modal open={formOpen} onClose={() => setFormOpen(false)} title={bookLabel}>
        <ProductAvailabilityForm {...props} />
      </Modal>
    </div>
  );
};

export default ProductAvailabilityWidgetMobile;
