import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { ChevronLeft, CalendarClock } from 'lucide-react';
import api, { isAxiosError } from 'actions/api';
import { paths } from 'actions/paths';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import Product from 'utils/vars/product';
import { toSearchParams } from 'utils/url-helpers';
import { formatStayDay, getBookEnabled } from 'utils/helpers/booking-helpers';
import { HttpResponseCode } from 'utils/vars/commons/http';
import { placeLabel } from 'utils/helpers/location-helpers';
import type { OfferDef } from 'utils/shapes/offer-shape';
import type { YachtTeaserDef } from 'utils/shapes/product/yacht-shape';
import type { SkipperTeaserDef } from 'utils/shapes/product/skipper-def';
import useSkipperMeInfo from 'hooks/me/use-skipper-me-info';
import FactList from 'components/general/fact-list';
import LayoutTitle from 'components/layout/layout-title';
import { trackLoading } from 'components/general/loading/loading-store';
import { useNotification } from 'components/general/notification';
import ProductMain from 'components/public/product/product-main';
import ProductSection from 'components/public/product/product-section';
import CancellationPolicy from 'components/bookings/cancellation-policy';
import OverviewOffer from 'components/public/book/overview/overview-offer';
import SkipperPicker, { useEligibleSkippers } from 'components/public/book/skipper-picker';
import type { PlaceDef } from 'utils/shapes/commons/location-shapes';
import type * as Api from 'utils/shapes/api-types';

type Props = {
  productType: Product;
  overview?: {
    requestParams: { from?: string; to?: string; guests?: number; departure?: PlaceDef };
    product: SkipperTeaserDef | YachtTeaserDef;
    offer: OfferDef | null;
    cancellation: Api.CancellationResponse | null;
    requireApproval?: boolean;
    quote?: Api.QuoteResponse;
  };
  onQuoteChanged?: () => void;
};

const BookRequest = ({ productType, overview, onQuoteChanged }: Props) => {
  const { t, formatCurrency, formatDate } = useI18n();
  const router = useRouter();
  const { id, ...backQuery } = router.query;
  const { from, to, guests } = router.query;
  const trip = [from, to, guests].join('|');
  const [message, setMessage] = useState('');
  const [chosenSkipper, setSkipper] = useState<SkipperTeaserDef>();
  const offersSkippers = productType === Product.YACHT && !!overview?.offer;
  const skippers = useEligibleSkippers(
    offersSkippers && id ? String(id) : undefined,
    overview?.requestParams.departure,
    from ? String(from) : undefined,
    to ? String(to) : undefined,
    guests ? String(guests) : undefined
  );
  const skipper = chosenSkipper && skippers.items?.some(item => item.id === chosenSkipper.id) ? chosenSkipper : undefined;
  const [changedFrom, setChangedFrom] = useState<{ total?: number; quote?: string; trip: string; terms: boolean }>();
  const { notifyError } = useNotification();
  const meInfo = useSkipperMeInfo(id);
  const isBookEnabled = getBookEnabled(!!overview?.offer, meInfo?.isOwner) && !(chosenSkipper && !skippers.items);
  const texts = overview?.requireApproval === false && !skipper ? 'BookInstant' : 'BookRequest';
  const explanation = skipper ? 'BookTrip' : texts;
  const productPath = productType === Product.SKIPPER ? ROUTES.PROFILES : ROUTES.YACHTS;
  const formatDay = (date?: string, time?: string) => (date ? formatStayDay(formatDate, date, time) : undefined);
  const changeNoticeText = () => {
    if (changedFrom?.trip !== trip || !overview?.offer || overview.quote?.id === changedFrom.quote) return undefined;
    if (changedFrom.total !== undefined && changedFrom.total !== overview.offer.total) {
      return t('BookRequest.priceChanged', { before: formatCurrency(changedFrom.total), after: formatCurrency(overview.offer.total) });
    }
    return changedFrom.terms ? t('BookRequest.termsChanged') : undefined;
  };
  const changeNotice = changeNoticeText();

  const messageTitle = () => {
    if (skipper) return 'BookRequest.message.title.trip';
    return productType === Product.SKIPPER ? 'BookRequest.message.title.skipper' : 'BookRequest.message.title.yacht';
  };

  const onFailed = (failure: string) => (error: unknown) => {
    if (onQuoteChanged && isAxiosError<{ message?: string }>(error) && error.response?.status === HttpResponseCode.CONFLICT) {
      setChangedFrom({ total: overview?.offer?.total, quote: overview?.quote?.id, trip, terms: error.response.data?.message === 'quote.changed' });
      onQuoteChanged();
      notifyError('BookRequest.quoteChanged');
      return;
    }
    notifyError(failure);
  };

  const onBookTrip = (skipperId: number) => {
    const trip = { yacht: id, skipper: skipperId, from, to, guests, departure: overview?.requestParams.departure?.ref, quote: overview?.quote?.id, message };
    trackLoading(api.post<Api.CreatedTripResponse>(paths.trips, trip)).then(
      ({ data: { skipPayment, yachtBookingId, skipperBookingId } }) => {
        router.push(
          skipPayment
            ? { pathname: ROUTES.BOOK_SUCCESS, query: { bookingId: yachtBookingId } }
            : { pathname: ROUTES.PAYMENTS_BANK, query: { bookingId: yachtBookingId, skipperBookingId } }
        );
      },
      error => {
        if (isAxiosError(error) && error.response && error.response.status < 500 && error.response.status !== HttpResponseCode.CONFLICT) skippers.mutate();
        onFailed('BookRequest.failed')(error);
      }
    );
  };

  const onBook = () => {
    if (!id || !from || !to || !guests) return;
    if (skipper) return onBookTrip(skipper.id);
    const departure = overview?.requestParams.departure?.ref;
    trackLoading(api.post<Api.CreatedBookingResponse>(paths.bookings, { product: id, from, to, guests, departure, quote: overview?.quote?.id, message })).then(
      res => {
        router.push({
          pathname: res.data.skipPayment ? ROUTES.BOOK_SUCCESS : ROUTES.PAYMENTS_BANK,
          query: { bookingId: res.data.bookingId },
        });
      },
      onFailed(`${texts}.failed`)
    );
  };

  return (
    <>
      <Link href={{ pathname: `${productPath}/${id}`, query: backQuery }} className="mb-4 inline-flex items-center gap-1 self-start text-[15px] font-medium text-muted no-underline hover:text-ink">
        <ChevronLeft className="size-4" aria-hidden />
        {t('BookRequest.back')}
      </Link>
      <LayoutTitle title={t(`${texts}.title`)} />
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
        <ProductMain>
          {overview && (
            <ProductSection title={t('BookRequest.details.title')}>
              <FactList
                facts={[
                  { label: t('BookRequest.details.checkIn'), value: formatDay(overview.requestParams.from, overview.quote?.checkInTime) },
                  { label: t('BookRequest.details.checkOut'), value: formatDay(overview.requestParams.to, overview.quote?.checkOutTime) },
                  { label: t('BookRequest.details.departure'), value: overview.requestParams.departure && placeLabel(overview.requestParams.departure) },
                  { label: t('BookRequest.details.guests'), value: overview.requestParams.guests },
                ]}
              />
            </ProductSection>
          )}
          {offersSkippers && overview.requestParams.departure && (
            <SkipperPicker
              departure={overview.requestParams.departure}
              skippers={skippers}
              selected={skipper}
              onSelect={setSkipper}
            />
          )}
          <ProductSection title={t(messageTitle())}>
            <label className="flex flex-col gap-3">
              <span className="text-[15px] text-muted">{t('BookRequest.message.description')}</span>
              <textarea
                value={message}
                autoComplete="off"
                rows={6}
                onChange={e => setMessage(e.target.value)}
                placeholder={t('BookRequest.message.placeholder')}
                className="w-full resize-y rounded-control border border-line bg-white px-3.5 py-3 font-sans text-base text-body outline-none placeholder:text-muted focus:border-focus focus:ring-3 focus:ring-focus/20"
              />
            </label>
          </ProductSection>
          {overview?.cancellation && (
            <ProductSection title={t('BookRequest.cancellation.title')}>
              <CancellationPolicy cancellation={overview.cancellation} />
            </ProductSection>
          )}
          <section className="flex flex-col gap-6 py-8">
            <div className="flex gap-4 rounded-panel bg-tint p-5">
              <CalendarClock className="size-6 shrink-0 text-primary" aria-hidden />
              <p className="m-0 text-[15px]">
                <span className="block font-semibold text-ink">{t(`${explanation}.explanation.title`)}</span>
                <span className="block text-muted">{t(`${explanation}.explanation.charge`)}</span>
              </p>
            </div>
            {changeNotice && (
              <p role="status" className="m-0 rounded-panel border border-danger/40 bg-danger-tint p-5 text-[15px] text-danger">{changeNotice}</p>
            )}
            <button
              type="button"
              onClick={onBook}
              disabled={!isBookEnabled}
              className="h-12 cursor-pointer rounded-control border-0 bg-primary px-8 font-sans text-base font-semibold text-white hover:bg-primary-hover disabled:cursor-default disabled:bg-tint-strong disabled:text-muted sm:self-start"
            >
              {t(`${texts}.submit`)}
            </button>
          </section>
        </ProductMain>
        <aside className="max-lg:order-first lg:sticky lg:top-6">
          {overview?.offer && from && to && (
            <OverviewOffer
              from={String(from)}
              to={String(to)}
              product={overview.product}
              productHref={`${productPath}/${overview.product.id}?${toSearchParams({ from, to })}`}
              offer={overview.offer}
              breakdown={overview.quote?.breakdown}
            />
          )}
          {skipper?.offer && overview?.offer && from && to && (
            <div className="mt-6 flex flex-col gap-6">
              <OverviewOffer
                from={String(from)}
                to={String(to)}
                product={skipper}
                productHref={`${ROUTES.PROFILES}/${skipper.id}?${toSearchParams({ from, to })}`}
                offer={skipper.offer}
              />
              <p className="m-0 flex justify-between gap-4 rounded-panel bg-tint p-6 font-semibold text-ink">
                <span>{t('BookTrip.total')}</span>
                <span>{formatCurrency(overview.offer.total + skipper.offer.total)}</span>
              </p>
            </div>
          )}
        </aside>
      </div>
    </>
  );
};

export default BookRequest;
