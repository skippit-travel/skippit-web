import Link from 'next/link';
import { useState } from 'react';
import useSWR from 'swr';
import { useRouter } from 'next/router';
import { ChevronLeft, CalendarClock, CalendarDays, MapPin, Users, LoaderCircle } from 'lucide-react';
import api, { isAxiosError } from 'actions/api';
import { paths } from 'actions/paths';
import type { Query } from 'actions/api';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import Product from 'utils/vars/product';
import { toSearchParams } from 'utils/url-helpers';
import { formatStayDay, getBookEnabled } from 'utils/helpers/booking-helpers';
import { HttpResponseCode } from 'utils/vars/commons/http';
import { placeLabel } from 'utils/helpers/location-helpers';
import { transformBookYachtOverview } from 'utils/transform/booking/transform-booking';
import type { OfferDef } from 'utils/shapes/offer-shape';
import type { YachtTeaserDef } from 'utils/shapes/product/yacht-shape';
import type { SkipperTeaserDef } from 'utils/shapes/product/skipper-def';
import useSkipperMeInfo from 'hooks/me/use-skipper-me-info';
import LayoutTitle from 'components/layout/layout-title';
import { trackLoading } from 'components/general/loading/loading-store';
import { useNotification } from 'components/general/notification';
import ProductMain from 'components/public/product/product-main';
import ProductSection from 'components/public/product/product-section';
import CancellationPolicy from 'components/bookings/cancellation-policy';
import OfferBreakdown from 'components/public/book/offer-breakdown';
import ProductSummary from 'components/public/product/product-summary';
import SkipperPicker, { useEligibleSkippers } from 'components/public/book/skipper-picker';
import type { PlaceDef } from 'utils/shapes/commons/location-shapes';
import type * as Api from 'utils/shapes/api-types';

const isRefused = (error: unknown) => isAxiosError(error) && [400, 404, 409].includes(error.response?.status ?? 0);

type Props = {
  productType: Product;
  overview?: {
    requestParams: { from?: string; to?: string; guests?: number; departure?: PlaceDef };
    product: SkipperTeaserDef | YachtTeaserDef;
    offer: OfferDef | null;
    cancellation: Api.CancellationResponse | null;
    requireApproval?: boolean;
    quote?: Api.QuoteResponse;
    skipperOffer?: OfferDef | null;
  };
  onQuoteChanged?: () => void;
  isLoading: boolean;
  onRetry: () => void;
};

const BookRequest = ({ productType, overview, onQuoteChanged, isLoading, onRetry }: Props) => {
  const { t, locale, formatCurrency, formatDate } = useI18n();
  const router = useRouter();
  const { id, ...backQuery } = router.query;
  const { from, to, guests } = router.query;
  const trip = [from, to, guests].join('|');
  const [message, setMessage] = useState('');
  const [skipper, setSkipper] = useState<SkipperTeaserDef>();
  const offersSkippers = productType === Product.YACHT && !!overview?.offer;
  const skippers = useEligibleSkippers(
    offersSkippers && id ? String(id) : undefined,
    overview?.requestParams.departure,
    from ? String(from) : undefined,
    to ? String(to) : undefined,
    guests ? String(guests) : undefined
  );
  const departure = overview?.requestParams.departure?.ref;
  const tripOverview = useSWR<Parameters<typeof transformBookYachtOverview>[0]>(
    skipper && id && from && to && departure
      ? [paths.bookingsOverview, { product: id, from, to, guests, departure, skipper: skipper.id, locale } satisfies Query]
      : null,
    {
      shouldRetryOnError: error => !isRefused(error),
      onError: error => {
        if (!isRefused(error)) return;
        setSkipper(undefined);
        skippers.mutate();
      },
    }
  );
  const quoted = skipper ? tripOverview.data && transformBookYachtOverview(tripOverview.data) : overview;
  const quotedTotal = quoted?.offer ? quoted.offer.total + (quoted.skipperOffer?.total ?? 0) : undefined;
  const quoteKey = [trip, skipper?.id].join('|');
  const [consents, setConsents] = useState<Record<string, { total?: number; quote?: string; terms: boolean }>>({});
  const consented = consents[quoteKey];
  if (quoted?.quote && !consented) {
    setConsents({ ...consents, [quoteKey]: { total: quotedTotal, quote: quoted.quote.id, terms: false } });
  }
  const { notifyError } = useNotification();
  const meInfo = useSkipperMeInfo(id);
  const isBookEnabled = getBookEnabled(!!quoted?.offer, meInfo?.isOwner) && !!guests && !(skipper && !quoted?.skipperOffer);
  const loading = isLoading || (skipper && !quoted && !tripOverview.error);
  const missingParams = !from || !to || !guests;
  const texts = overview?.requireApproval === false && !skipper ? 'BookInstant' : 'BookRequest';
  const explanation = skipper ? 'BookTrip' : texts;
  const productPath = productType === Product.SKIPPER ? ROUTES.PROFILES : ROUTES.YACHTS;
  const formatDay = (date?: string, time?: string) => (date ? formatStayDay(formatDate, date, time) : undefined);
  const changeNoticeText = () => {
    if (!consented || quotedTotal === undefined || quoted?.quote?.id === consented.quote) return undefined;
    if (consented.total !== undefined && consented.total !== quotedTotal) {
      return t('BookRequest.priceChanged', { before: formatCurrency(consented.total), after: formatCurrency(quotedTotal) });
    }
    return consented.terms ? t('BookRequest.termsChanged') : undefined;
  };
  const changeNotice = changeNoticeText();

  const messageTitle = () => {
    if (skipper) return 'BookRequest.message.title.trip';
    return productType === Product.SKIPPER ? 'BookRequest.message.title.skipper' : 'BookRequest.message.title.yacht';
  };

  const onFailed = (failure: string) => (error: unknown) => {
    if (onQuoteChanged && isAxiosError<{ message?: string }>(error) && error.response?.status === HttpResponseCode.CONFLICT) {
      const terms = error.response.data?.message === 'quote.changed';
      setConsents(all => (all[quoteKey] ? { ...all, [quoteKey]: { ...all[quoteKey], terms } } : all));
      if (skipper) {
        tripOverview.mutate();
        skippers.mutate();
      } else onQuoteChanged();
      notifyError('BookRequest.quoteChanged');
      return;
    }
    notifyError(failure);
  };

  const onBookTrip = (skipperId: number) => {
    const trip = { yacht: id, skipper: skipperId, from, to, guests, departure, quote: quoted?.quote?.id, message };
    trackLoading(api.post<Api.CreatedTripResponse>(paths.trips, trip)).then(
      ({ data: { skipPayment, yachtBookingId, skipperBookingId } }) => {
        router.push(
          skipPayment
            ? { pathname: ROUTES.BOOK_SUCCESS, query: { bookingId: yachtBookingId } }
            : { pathname: ROUTES.PAYMENTS_BANK, query: { bookingId: yachtBookingId, skipperBookingId } }
        );
      },
      error => {
        if (isAxiosError(error) && error.response && error.response.status < 500 && error.response.status !== HttpResponseCode.CONFLICT) {
          skippers.mutate();
          tripOverview.mutate();
        }
        onFailed('BookRequest.failed')(error);
      }
    );
  };

  const onBook = () => {
    if (!id || !from || !to || !guests) return;
    setConsents({ ...consents, [quoteKey]: { total: quotedTotal, quote: quoted?.quote?.id, terms: false } });
    if (skipper) return onBookTrip(skipper.id);
    trackLoading(
      api.post<Api.CreatedBookingResponse>(paths.bookings, {
        product: id,
        from,
        to,
        guests,
        departure,
        quote: overview?.quote?.id,
        message,
      })
    ).then(
      res => {
        router.push({
          pathname: res.data.skipPayment ? ROUTES.BOOK_SUCCESS : ROUTES.PAYMENTS_BANK,
          query: { bookingId: res.data.bookingId },
        });
      },
      onFailed(`${texts}.failed`)
    );
  };

  const tripFacts = overview && [
    {
      icon: CalendarDays,
      label: t('BookRequest.details.checkIn'),
      value: formatDay(overview.requestParams.from, quoted?.quote?.checkInTime ?? overview.quote?.checkInTime),
    },
    {
      icon: CalendarDays,
      label: t('BookRequest.details.checkOut'),
      value: formatDay(overview.requestParams.to, quoted?.quote?.checkOutTime ?? overview.quote?.checkOutTime),
    },
    {
      icon: MapPin,
      label: t('BookRequest.details.departure'),
      value: overview.requestParams.departure && placeLabel(overview.requestParams.departure),
    },
    { icon: Users, label: t('BookRequest.details.guests'), value: overview.requestParams.guests },
  ];
  return (
    <div className="mx-auto w-full max-w-5xl max-lg:pb-20">
      <Link
        href={{ pathname: `${productPath}/${id}`, query: backQuery }}
        className="mb-4 inline-flex items-center gap-1 self-start text-[15px] font-medium text-muted no-underline hover:text-ink"
      >
        <ChevronLeft className="size-4" aria-hidden />
        {t('BookRequest.back')}
      </Link>
      <LayoutTitle title={t(`${texts}.title`)} />
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
        <ProductMain>
          {tripFacts && (
            <ProductSection>
              <h2 className="sr-only">{t('BookRequest.details.title')}</h2>
              <dl className="grid grid-cols-2 gap-5">
                {tripFacts.map(
                  ({ icon: Icon, label, value }) =>
                    value && (
                      <div key={label}>
                        <dt className="flex items-center gap-2 text-sm text-muted">
                          <Icon aria-hidden className="size-4" />
                          {label}
                        </dt>
                        <dd className="mt-1 font-bold text-ink">{value}</dd>
                      </div>
                    )
                )}
              </dl>
            </ProductSection>
          )}
          {offersSkippers && guests && overview.requestParams.departure && (
            <SkipperPicker
              departure={overview.requestParams.departure}
              skippers={skippers}
              selected={skipper && quoted?.skipperOffer ? { ...skipper, offer: quoted.skipperOffer } : skipper}
              onSelect={setSkipper}
            />
          )}
          {overview && (
            <ProductSection>
              <div className="flex gap-4 rounded-panel bg-tint p-5">
                <CalendarClock className="size-6 shrink-0 text-ink" aria-hidden />
                <p className="m-0 text-[15px]">
                  <span className="block font-semibold text-ink">{t(`${explanation}.explanation.title`)}</span>
                  <span className="block text-muted">{t(`${explanation}.explanation.charge`)}</span>
                </p>
              </div>
            </ProductSection>
          )}
          {overview && (
            <ProductSection title={t(messageTitle())}>
              <label className="flex flex-col gap-3">
                <span className="text-[15px] text-muted">{t('BookRequest.message.description')}</span>
                <textarea
                  value={message}
                  autoComplete="off"
                  rows={4}
                  onChange={e => setMessage(e.target.value)}
                  placeholder={t('BookRequest.message.placeholder')}
                  className="w-full resize-y rounded-control border border-line bg-white px-3.5 py-3 font-sans text-base text-body outline-none placeholder:text-muted focus:border-focus focus:ring-3 focus:ring-focus/20"
                />
              </label>
            </ProductSection>
          )}
          {overview?.cancellation && (
            <ProductSection title={t('BookRequest.cancellation.title')}>
              <CancellationPolicy cancellation={overview.cancellation} />
            </ProductSection>
          )}
        </ProductMain>
        <aside
          id="price-details"
          className="min-w-0 scroll-mt-5 rounded-panel bg-white p-5 shadow-raised sm:p-6 lg:sticky lg:top-6 lg:max-h-[calc(100dvh-3rem)] lg:overflow-y-auto"
        >
          {overview && (
            <ProductSummary product={overview.product} href={`${productPath}/${overview.product.id}?${toSearchParams({ from, to })}`} />
          )}
          {quoted?.offer && from && to && !missingParams ? (
            <div aria-live="polite">
              <h2 className="mt-5 mb-2 border-t border-line pt-5 font-display text-lg font-bold tracking-tight text-ink">
                {t('OverviewOffer.offer')}
              </h2>
              <OfferBreakdown
                from={String(from)}
                to={String(to)}
                offer={quoted.offer}
                breakdown={quoted.quote?.breakdown}
                skipperOffer={quoted.skipperOffer}
              />
            </div>
          ) : loading ? (
            <p role="status" className="flex items-center gap-2 py-4 text-muted">
              <LoaderCircle aria-hidden className="size-5 animate-spin" />
              {t('BookRequest.loading')}
            </p>
          ) : (
            <div role="alert" className="py-4">
              <p>{t(missingParams ? 'BookRequest.incomplete' : 'BookRequest.unavailable')}</p>
              {!missingParams && (
                <button
                  type="button"
                  className="mt-2 cursor-pointer font-bold text-primary underline"
                  onClick={skipper ? () => tripOverview.mutate() : onRetry}
                >
                  {t('BookRequest.retry')}
                </button>
              )}
            </div>
          )}
          <div className="max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-10 max-lg:border-t max-lg:border-line max-lg:bg-white max-lg:px-4 max-lg:pt-3 max-lg:pb-[max(.75rem,env(safe-area-inset-bottom))] lg:mt-5">
            {changeNotice && (
              <p role="status" className="mb-3 rounded-panel border border-danger/40 bg-danger-tint p-3 text-[15px] text-danger">
                {changeNotice}
              </p>
            )}
            <div className="flex items-center justify-between gap-3">
              {quotedTotal !== undefined && !missingParams && (
                <a className="shrink-0 text-ink lg:hidden" href="#price-details" aria-live="polite">
                  <strong className="block text-lg">{formatCurrency(quotedTotal)}</strong>
                  <span className="block text-sm text-muted underline">{t('OverviewOffer.offer')}</span>
                </a>
              )}
              <button
                type="button"
                onClick={onBook}
                disabled={!isBookEnabled}
                className="min-h-12 flex-1 cursor-pointer rounded-control border-0 bg-primary px-4 py-2 font-sans text-base font-semibold text-white hover:bg-primary-hover disabled:cursor-default disabled:bg-tint-strong disabled:text-muted"
              >
                {t(`${texts}.submit`)}
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default BookRequest;
