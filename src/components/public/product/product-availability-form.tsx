import useI18n from 'i18n/use-i18n';
import { useRouter } from 'next/router';
import type { ParsedUrlQuery } from 'querystring';
import Product from 'utils/vars/product';
import { OfferDef } from 'utils/shapes/offer-shape';
import { MeInfoDef } from 'utils/shapes/me-info-shape';
import { useState, ChangeEvent, useRef } from 'react';
import { exceedsCapacity, getBookEnabled } from 'utils/helpers/booking-helpers';
import { equalDateNoTime, formatDateOnly, parseDateOnly } from 'utils/date';
import DateRangePicker, { DateRange } from 'components/general/inputs/date-range-picker';
import OfferBreakdown from 'components/public/book/offer-breakdown';

type Props = {
  type: Product;
  from?: string;
  to?: string;
  departure?: string;
  guests: number | '';
  maxGuests?: number;
  availableDates: Date[];
  departures?: { label: string; value: string; hint?: string }[];
  offer?: OfferDef | null;
  meInfo?: MeInfoDef;
  instant?: boolean;
  onBook: (offer?: OfferDef) => void;
};

const fieldClass =
  'flex h-14 w-full flex-col justify-center border-0 bg-transparent px-3.5 text-left font-sans outline-none focus-visible:bg-tint';
const fieldLabelClass = 'text-xs font-bold text-muted';

const ProductAvailabilityForm = ({
  type,
  from,
  to,
  departure,
  guests,
  maxGuests,
  availableDates,
  departures,
  offer,
  meInfo,
  instant,
  onBook,
}: Props) => {
  const { t, formatCurrency } = useI18n();
  const router = useRouter();
  const isBookEnabled = getBookEnabled(!!offer, meInfo?.isOwner);
  const tooManyGuests = exceedsCapacity(guests, maxGuests);
  const guestsRef = useRef<HTMLInputElement>(null);
  const departureRef = useRef<HTMLSelectElement>(null);
  const [datesOpen, setDatesOpen] = useState(false);

  function onBookLocal() {
    if (Product.SKIPPER === type && !departure) {
      departureRef.current?.focus();
      return;
    }
    if (!guests) {
      guestsRef.current?.focus();
      return;
    }
    if (!from || !to) {
      setDatesOpen(true);
      return;
    }
    onBook();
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

  function onDepartureChange(e: ChangeEvent<HTMLSelectElement>) {
    const query: ParsedUrlQuery = { ...router.query, departure: e.target.value };
    if (type === Product.YACHT) {
      delete query.from;
      delete query.to;
    }
    router.push({ query });
  }

  function onGuestsChange(e: ChangeEvent<HTMLInputElement>) {
    router.push({ query: { ...router.query, guests: e.target.value } });
  }

  return (
    <div className="font-sans text-body">
      <div className="mb-5 flex flex-wrap items-baseline gap-x-2 text-ink" aria-live="polite">
        {offer && <strong className="font-display text-2xl font-bold tracking-tight">{formatCurrency(offer.total)}</strong>}
        <p className={offer ? 'text-sm text-muted' : 'font-display text-lg font-semibold tracking-tight'}>
          {offer
            ? t('BusinessProfileCheckAvailability.price.title')
            : from && to
              ? t('crumb.listings.availability')
              : t('BusinessProfileCheckAvailability.add-dates')}
        </p>
      </div>
      <div className="overflow-hidden rounded-panel border border-line">
        <DateRangePicker
          value={[from ? parseDateOnly(from) : null, to ? parseDateOnly(to) : null]}
          onChange={onRangeChange}
          open={datesOpen}
          onOpenChange={setDatesOpen}
          disablePast
          isDayDisabled={day => !availableDates.some(availableDay => equalDateNoTime(day, availableDay))}
          className="grid grid-cols-2 divide-x divide-line"
          renderTrigger={(position, text) => (
            <button type="button" className={`${fieldClass} cursor-pointer`}>
              <span className={fieldLabelClass}>
                {t(position === 'start' ? 'BusinessProfileCheckAvailability.check-in' : 'BusinessProfileCheckAvailability.check-out')}
              </span>
              <span className={`text-[15px] ${text ? 'text-body' : 'text-muted'}`}>{text ?? t('public.search.filters.add-date')}</span>
            </button>
          )}
        />
        {departures && (Product.SKIPPER === type || departures.length > 1) && (
          <label className={`${fieldClass} border-t border-line focus-within:bg-tint`}>
            <span className={fieldLabelClass}>{t('BusinessProfileCheckAvailability.departure')}</span>
            <select
              ref={departureRef}
              value={departure ?? ''}
              onChange={onDepartureChange}
              className="m-0 -ml-1 w-full cursor-pointer border-0 bg-transparent p-0 font-sans text-[15px] text-body outline-none"
            >
              <option value="" disabled>
                {t('BusinessProfileCheckAvailability.departure.placeholder')}
              </option>
              {departures.map(option => (
                <option key={option.value} value={option.value}>
                  {option.hint ? `${option.label} · ${option.hint}` : option.label}
                </option>
              ))}
            </select>
          </label>
        )}
        <label className={`${fieldClass} border-t border-line focus-within:bg-tint`}>
          <span className={fieldLabelClass}>{t('BusinessProfileCheckAvailability.guests')}</span>
          <input
            ref={guestsRef}
            type="number"
            name="guests"
            min={1}
            max={maxGuests}
            aria-invalid={tooManyGuests}
            value={guests}
            onChange={onGuestsChange}
            placeholder={t('BusinessProfileCheckAvailability.guests.placeholder')}
            className="m-0 w-full border-0 bg-transparent p-0 font-sans text-[15px] text-body outline-none placeholder:text-muted"
          />
        </label>
      </div>
      {(tooManyGuests || offer === null) && (
        <p className="m-0 mt-4 font-semibold text-danger">
          {tooManyGuests
            ? t('BusinessProfileCheckAvailability.guests.max', { smart_count: maxGuests })
            : t('BusinessProfileCheckAvailability.not-available')}
        </p>
      )}
      {offer && from && to && (
        <div className="mt-5">
          <OfferBreakdown from={from} to={to} offer={offer} />
        </div>
      )}
      <button
        type="button"
        onClick={onBookLocal}
        disabled={!isBookEnabled}
        className="mt-5 h-12 w-full cursor-pointer rounded-control border-0 bg-primary font-sans text-base font-semibold text-white hover:bg-primary-hover disabled:cursor-default disabled:bg-tint-strong disabled:text-muted"
      >
        {t(`BusinessProfileCheckAvailability.${instant ? 'instant' : 'request'}`)}
      </button>
      <p className="m-0 mt-3 text-center text-sm text-muted">
        {t(type === Product.SKIPPER ? 'BusinessProfile.skipperOnly' : 'yacht.marinaCharges')}
      </p>
    </div>
  );
};

export default ProductAvailabilityForm;
