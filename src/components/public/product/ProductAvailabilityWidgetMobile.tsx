import useI18n from 'i18n/useI18n';
import { useRouter } from 'next/router';
import Dialog from '@mui/material/Dialog';
import Button from 'components/general/button';
import { OfferDef } from 'utils/shapes/OfferShape';
import { format, equalDateNoTime } from 'utils/date';
import { MeInfoDef } from 'utils/shapes/MeInfoShape';
import { useState, Ref, SetStateAction } from 'react';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import { getBookEnabled } from 'utils/helpers/booking-helpers';
import { DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker';
import styles from 'components/public/product/ProductAvailabilityWidgetMobile.module.scss';

type FieldProps = {
  ref: Ref<any>;
  from?: string;
  to?: string;
  offer?: OfferDef;
  setOpen: (state: SetStateAction<boolean>) => void;
};
const Field = ({ ref, from, to, offer, setOpen }: FieldProps) => {
  const { t } = useI18n();
  return (
    <button ref={ref} onClick={() => setOpen((state: boolean) => !state)}>
      {offer === undefined && <span className={styles.addDates}>{t('BusinessProfileCheckAvailabilityMobile.add-dates')}</span>}
      {offer === null && <span className={styles.notAvailable}>{t('BusinessProfileCheckAvailabilityMobile.not-available')}</span>}
      {offer && (
        <div className={styles.offer}>
          <span className={styles.cost}>{formatCurrency(offer?.total)}</span>
          {from && to && <span className={styles.dates}>{`${format(new Date(from), 'LLL d')} - ${format(new Date(to), 'LLL d')}`}</span>}
        </div>
      )}
    </button>
  );
};

type Props = {
  id: number;
  from?: string;
  to?: string;
  availableDates: Date[];
  offer?: OfferDef;
  meInfo?: MeInfoDef;
  requireApproval?: boolean;
  onBook: Function;
};
const ProductAvailabilityWidgetMobile = ({ id, from, to, availableDates, offer, meInfo, requireApproval, onBook }: Props) => {
  const { t } = useI18n();
  const router = useRouter();
  const isBookEnabled = getBookEnabled(!!offer, meInfo?.isOwner);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  function onBookLocal() {
    if (from && to) {
      onBook();
      return;
    }
    setIsOpen(true);
  }

  function onRangeChange([rangeFrom, rangeTo]: [Date | null, Date | null]) {
    router.push({
      query: {
        id,
        from: rangeFrom && format(rangeFrom, 'yyyy-MM-dd'),
        to: rangeTo && format(rangeTo, 'yyyy-MM-dd'),
      },
    });
  }

  return (
    <div className={styles.container}>
      <DateRangePicker
        open={isOpen}
        onClose={() => setIsOpen(false)}
        value={[from ? new Date(from) : null, to ? new Date(to) : null]}
        disablePast
        shouldDisableDate={day => availableDates?.filter(avDay => equalDateNoTime(day, avDay))?.length === 0}
        onChange={onRangeChange}
        slots={{
          field: Field,
          dialog: Dialog,
        }}
        slotProps={{
          field: {
            from,
            to,
            offer,
            setOpen: setIsOpen,
          } as FieldProps,
          dialog: {
            className: styles.dialog,
          },
        }}
      />
      <Button
        type="button"
        color="primary"
        variant="contained"
        onClick={onBookLocal}
        disabled={!isBookEnabled}
        className={styles.submit}
      >
        {t('BusinessProfileCheckAvailabilityMobile.request')}
      </Button>
    </div>
  );
};

export default ProductAvailabilityWidgetMobile;
