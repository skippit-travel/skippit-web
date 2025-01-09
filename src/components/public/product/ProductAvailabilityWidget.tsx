import useI18n from 'i18n/useI18n';
import { useRouter } from 'next/router';
import Product from 'utils/vars/Product';
import Button from 'components/general/button';
import Divider from 'components/general/Divider';
import { OfferDef } from 'utils/shapes/OfferShape';
import { MeInfoDef } from 'utils/shapes/MeInfoShape';
import { useState, ChangeEvent, useRef } from 'react';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import { getBookEnabled } from 'utils/helpers/booking-helpers';
import NumberInput from 'components/general/inputs/NumberInput';
import Typography from 'components/general/typography/Typography';
import DateRangeInput from 'components/general/inputs/DateRangeInput';
import { format, equalDateNoTime, getDateRangeExclusive } from 'utils/date';
import SelectInput, { SelectChangeEvent } from 'components/general/inputs/SelectInput';
import styles from 'components/public/product/ProductAvailabilityWidget.module.scss';

type Props = {
  type: Product;
  from?: string;
  to?: string;
  departure?: number | '';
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
  const [locationError, setLocationError] = useState(false);
  const [guestsError, setGuestsError] = useState(false);

  async function onBookLocal() {
    if (Product.SKIPPER === type && !departure) {
      locationRef.current?.focus();
      // setLocationError(true);
      return;
    }
    if (!guests) {
      guestsRef.current?.focus();
      // setGuestsError(true);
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
          error={locationError ? t('BusinessProfileCheckAvailability.departure.required') : undefined}
          onChange={onLocationChange}
          className={styles.destination}
        />
      )}
      <NumberInput
        ref={guestsRef}
        name="guests"
        value={guests}
        label={t('BusinessProfileCheckAvailability.guests')}
        error={guestsError}
        helperText={guestsError ? t('BusinessProfileCheckAvailability.guests.required') : undefined}
        onChange={onGuestsChange}
        variant="outlined"
        className={styles.guests}
      />
      {offer === null && <div className={styles.notAvailable}>{t('BusinessProfileCheckAvailability.not-available')}</div>}
      {offer && from && to && (
        <div className={styles.offer}>
          <div className={styles.offerItem}>
            <span>
              {t('BusinessProfileCheckAvailability.days', { smart_count: getDateRangeExclusive(new Date(from), new Date(to)).length })}
            </span>
            <span>{formatCurrency(offer?.amount)}</span>
          </div>
          <div className={styles.offerItem}>
            <span>{t('BusinessProfileCheckAvailability.skippit.fees')}</span>
            <span>{formatCurrency(offer?.commission)}</span>
          </div>
          <div className={styles.offerItem}>
            <span>{t('BusinessProfileCheckAvailability.vat')}</span>
            <span>{formatCurrency(offer?.vat)}</span>
          </div>
          <Divider />
          <div className={styles.offerItem}>
            <span>{t('BusinessProfileCheckAvailability.total')}</span>
            <span>{formatCurrency(offer?.total)}</span>
          </div>
        </div>
      )}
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
