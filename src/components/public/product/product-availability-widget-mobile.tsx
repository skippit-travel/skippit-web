import useI18n from 'i18n/use-i18n';
import { useState } from 'react';
import { useRouter } from 'next/router';
import Button from '@mui/material/Button';
import { OfferDef } from 'utils/shapes/offer-shape';
import { format, equalDateNoTime } from 'utils/date';
import { MeInfoDef } from 'utils/shapes/me-info-shape';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import { getBookEnabled } from 'utils/helpers/booking-helpers';
import DateRangeInput, { DateRange, DateRangePosition } from 'components/general/inputs/date-range-input';
import styles from 'components/public/product/product-availability-widget-mobile.module.scss';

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
  const [openDate, setOpenDate] = useState<DateRangePosition | null>(null);

  function onBookLocal() {
    if (from && to) {
      onBook();
      return;
    }
    setOpenDate('start');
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
    <div className={styles.container}>
      <button type="button" onClick={() => setOpenDate('start')}>
        {offer === undefined && <span className={styles.addDates}>{t('BusinessProfileCheckAvailabilityMobile.add-dates')}</span>}
        {offer === null && <span className={styles.notAvailable}>{t('BusinessProfileCheckAvailabilityMobile.not-available')}</span>}
        {offer && (
          <div className={styles.offer}>
            <span className={styles.cost}>{formatCurrency(offer.total)}</span>
            {from && to && <span className={styles.dates}>{`${format(new Date(from), 'LLL d')} - ${format(new Date(to), 'LLL d')}`}</span>}
          </div>
        )}
      </button>
      <DateRangeInput
        dialog
        open={openDate}
        onOpenChange={setOpenDate}
        value={[from ? new Date(from) : null, to ? new Date(to) : null]}
        disablePast
        shouldDisableDate={day => !availableDates.some(availableDay => equalDateNoTime(day, availableDay))}
        markAvailableDays
        onChange={onRangeChange}
        className={styles.dateFields}
      />
      <Button type="button" color="primary" variant="contained" onClick={onBookLocal} disabled={!isBookEnabled} className={styles.submit}>
        {t('BusinessProfileCheckAvailabilityMobile.request')}
      </Button>
    </div>
  );
};

export default ProductAvailabilityWidgetMobile;
