import useI18n from 'i18n/useI18n';
import { useRouter } from 'next/router';
import Product from 'utils/vars/Product';
import Button from 'components/general/button';
import { OfferDef } from 'utils/shapes/OfferShape';
import { MeInfoDef } from 'utils/shapes/MeInfoShape';
import { useState, ChangeEvent, useRef } from 'react';
import { getBookEnabled } from 'utils/helpers/booking-helpers';
import NumberInput from 'components/general/inputs/NumberInput';
import Typography from 'components/general/typography/Typography';
import DateRangeInput from 'components/general/inputs/DateRangeInput';
import { format, equalDateNoTime } from 'utils/date';
import SelectInput, { SelectChangeEvent } from 'components/general/inputs/SelectInput';
import OfferBreakdown from 'components/public/book/OfferBreakdown';
import styles from 'components/public/product/ProductAvailabilityWidget.module.scss';

type Props = {
  type: Product;
  from?: string;
  to?: string;
  departure?: string;
  guests: number | '';
  availableDates: Date[];
  locations?: { label: string; value: number }[];
  offer?: OfferDef | null;
  meInfo?: MeInfoDef;
  onBook: (offer?: OfferDef) => void;
  className?: string;
};

const ProductAvailabilityWidget = ({
  type,
  from,
  to,
  departure,
  guests,
  availableDates,
  locations,
  offer,
  meInfo,
  onBook,
  className = '',
}: Props) => {
  const { t } = useI18n();
  const router = useRouter();
  const isBookEnabled = getBookEnabled(!!offer, meInfo?.isOwner);
  const guestsRef = useRef<HTMLInputElement>(null);
  const locationRef = useRef<HTMLSelectElement>(null);
  const [isDateOpen, setIsDateOpen] = useState(false);

  async function onBookLocal() {
    if (Product.SKIPPER === type && !departure) {
      locationRef.current?.focus();
      return;
    }
    if (!guests) {
      guestsRef.current?.focus();
      return;
    }
    if (!from || !to) {
      setIsDateOpen(true);
      return;
    }
    onBook();
  }

  function onRangeChange([rangeFrom, rangeTo]: [Date | null, Date | null]) {
    router.push({
      query: {
        ...router.query,
        from: rangeFrom && format(rangeFrom, 'yyyy-MM-dd'),
        to: rangeTo && format(rangeTo, 'yyyy-MM-dd'),
      },
    });
  }

  function onLocationChange(e: SelectChangeEvent) {
    router.push({
      query: { ...router.query, departure: e.target.value },
    });
  }

  function onGuestsChange(e: ChangeEvent<HTMLInputElement>) {
    router.push({
      query: { ...router.query, guests: e.target.value },
    });
  }

  return (
    <div className={`${styles.container} ${className}`}>
      {offer === undefined && <span className={styles.addDates}>{t('BusinessProfileCheckAvailability.add-dates')}</span>}
      <DateRangeInput
        open={isDateOpen}
        value={[from ? new Date(from) : null, to ? new Date(to) : null]}
        labels={{
          start: t('BusinessProfileCheckAvailability.check-in'),
          end: t('BusinessProfileCheckAvailability.check-out'),
        }}
        disablePast
        shouldDisableDate={day => availableDates?.filter(avDay => equalDateNoTime(day, avDay))?.length === 0}
        onOpen={() => setIsDateOpen(true)}
        onClose={() => setIsDateOpen(false)}
        onChange={onRangeChange}
        className={styles.dateRangeInput}
      />
      {Product.SKIPPER === type && locations && (
        <SelectInput
          ref={locationRef}
          value={departure}
          options={locations}
          label={t('BusinessProfileCheckAvailability.departure')}
          onChange={onLocationChange}
          className={styles.destination}
        />
      )}
      <NumberInput
        ref={guestsRef}
        name="guests"
        value={guests}
        label={t('BusinessProfileCheckAvailability.guests')}
        onChange={onGuestsChange}
        variant="outlined"
        className={styles.guests}
      />
      {offer === null && <div className={styles.notAvailable}>{t('BusinessProfileCheckAvailability.not-available')}</div>}
      {offer && from && to && <OfferBreakdown from={from} to={to} offer={offer} />}
      <div className={styles.submitContainer}>
        <Typography variant="body2" component="span" className={styles.noCharge}>
          {t('BusinessProfileCheckAvailability.no-charge')}
        </Typography>
        <Button type="button" color="primary" variant="contained" onClick={onBookLocal} disabled={!isBookEnabled} className={styles.submit}>
          {t('BusinessProfileCheckAvailability.request')}
        </Button>
      </div>
    </div>
  );
};

export default ProductAvailabilityWidget;
