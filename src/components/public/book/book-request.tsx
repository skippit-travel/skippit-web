import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { ChevronLeft, CalendarClock } from 'lucide-react';
import api from 'actions/api';
import { paths } from 'actions/paths';
import useI18n from 'i18n/use-i18n';
import { format, parseDateOnly } from 'utils/date';
import ROUTES from 'utils/vars/routes';
import Product from 'utils/vars/product';
import { toSearchParams } from 'utils/url-helpers';
import { getBookEnabled } from 'utils/helpers/booking-helpers';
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
import type * as Api from 'utils/shapes/api-types';

type Props = {
  productType: Product;
  overview?: {
    requestParams: { from?: string; to?: string; guests?: number; departure?: { id: number; name: string } };
    product: SkipperTeaserDef | YachtTeaserDef;
    offer: OfferDef | null;
    cancellation: { fullRefundDate: string; partialRefundDate: string } | null;
    requireApproval?: boolean;
  };
};

const BookRequest = ({ productType, overview }: Props) => {
  const { t } = useI18n();
  const router = useRouter();
  const { id, ...backQuery } = router.query;
  const { from, to, guests } = router.query;
  const [message, setMessage] = useState('');
  const { notifyError } = useNotification();
  const meInfo = useSkipperMeInfo(id);
  const isBookEnabled = getBookEnabled(!!overview?.offer, meInfo?.isOwner);
  const texts = overview?.requireApproval === false ? 'BookInstant' : 'BookRequest';
  const productPath = productType === Product.SKIPPER ? ROUTES.PROFILES : ROUTES.YACHTS;
  const formatDay = (date?: string) => (date ? format(parseDateOnly(date), 'EEE, d MMM yyyy') : undefined);

  const onBook = () => {
    if (!id || !from || !to || !guests) return;
    const departure = overview?.requestParams.departure?.id;
    trackLoading(api.post<Api.CreatedBookingResponse>(paths.bookings, { product: id, from, to, guests, departure, message })).then(
      res => {
        router.push({
          pathname: res.data.skipPayment ? ROUTES.BOOK_SUCCESS : ROUTES.PAYMENTS_BANK,
          query: { bookingId: res.data.bookingId },
        });
      },
      () => notifyError(`${texts}.failed`)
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
                  { label: t('BookRequest.details.checkIn'), value: formatDay(overview.requestParams.from) },
                  { label: t('BookRequest.details.checkOut'), value: formatDay(overview.requestParams.to) },
                  { label: t('BookRequest.details.departure'), value: overview.requestParams.departure?.name },
                  { label: t('BookRequest.details.guests'), value: overview.requestParams.guests },
                ]}
              />
            </ProductSection>
          )}
          <ProductSection title={t(productType === Product.SKIPPER ? 'BookRequest.message.title.skipper' : 'BookRequest.message.title.yacht')}>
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
                <span className="block font-semibold text-ink">{t(`${texts}.explanation.title`)}</span>
                <span className="block text-muted">{t(`${texts}.explanation.charge`)}</span>
              </p>
            </div>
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
            />
          )}
        </aside>
      </div>
    </>
  );
};

export default BookRequest;
