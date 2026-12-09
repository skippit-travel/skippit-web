import useI18n from 'i18n/use-i18n';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { OfferDef } from 'utils/shapes/offer-shape';
import { format, equalDateNoTime } from 'utils/date';
import { MeInfoDef } from 'utils/shapes/me-info-shape';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import { getBookEnabled } from 'utils/helpers/booking-helpers';
import DateRangePicker, { DateRange } from 'components/general/inputs/date-range-picker';

type Props = {
  from?: string;
  to?: string;
  availableDates: Date[];
  offer?: OfferDef | null;
  meInfo?: MeInfoDef;
  onBook: () => void;
};

const ProductAvailabilityWidgetMobile = ({ from, to, availableDates, offer, meInfo, onBook }: Props) => {
  const { t } = useI18n();
  const router = useRouter();
  const isBookEnabled = getBookEnabled(!!offer, meInfo?.isOwner);
  const [datesOpen, setDatesOpen] = useState(false);

  function onBookLocal() {
    if (from && to) {
      onBook();
      return;
    }
    setDatesOpen(true);
  }

  function onRangeChange([rangeFrom, rangeTo]: DateRange) {
    router.push({
      query: {
        ...router.query,
        from: rangeFrom && format(rangeFrom, 'yyyy-MM-dd'),
        to: rangeTo && format(rangeTo, 'yyyy-MM-dd'),
      },
    });
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-10 flex items-center justify-between gap-4 border-t border-line bg-white px-4 py-3 font-sans text-body sm:px-6 lg:hidden">
      <DateRangePicker
        value={[from ? new Date(from) : null, to ? new Date(to) : null]}
        onChange={onRangeChange}
        open={datesOpen}
        onOpenChange={setDatesOpen}
        disablePast
        isDayDisabled={day => !availableDates.some(availableDay => equalDateNoTime(day, availableDay))}
        singleTrigger
        renderTrigger={() => (
          <button type="button" className="min-w-0 cursor-pointer border-0 bg-transparent p-0 text-left font-sans">
            {offer === undefined && <span className="text-[15px] font-semibold text-primary underline">{t('BusinessProfileCheckAvailabilityMobile.add-dates')}</span>}
            {offer === null && <span className="text-[15px] font-semibold text-danger">{t('BusinessProfileCheckAvailabilityMobile.not-available')}</span>}
            {offer && (
              <>
                <span className="block text-lg font-semibold text-ink">{formatCurrency(offer.total)}</span>
                {from && to && <span className="block text-sm text-muted underline">{`${format(new Date(from), 'd MMM')} – ${format(new Date(to), 'd MMM')}`}</span>}
              </>
            )}
          </button>
        )}
      />
      <button
        type="button"
        onClick={onBookLocal}
        disabled={!isBookEnabled}
        className="h-12 shrink-0 cursor-pointer rounded-control border-0 bg-primary px-5 font-sans text-[15px] font-semibold text-white hover:bg-primary-hover disabled:cursor-default disabled:bg-tint-strong disabled:text-muted"
      >
        {t('BusinessProfileCheckAvailabilityMobile.request')}
      </button>
    </div>
  );
};

export default ProductAvailabilityWidgetMobile;
