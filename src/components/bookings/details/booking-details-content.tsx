import Image from 'next/image';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import { format } from 'utils/date';
import ROUTES from 'utils/vars/routes';
import type BookingDef from 'utils/shapes/booking-def';
import type { ImageUrls } from 'utils/shapes/general/image-shape';
import FactList from 'components/general/fact-list';
import ProductMain from 'components/public/product/product-main';
import ProductSection from 'components/public/product/product-section';
import CancellationPolicy from 'components/bookings/cancellation-policy';

type Props = {
  booking: BookingDef;
  counterpart: { name: string; photo?: ImageUrls; role: string; isClient: boolean };
};

const BookingDetailsContent = ({ booking, counterpart }: Props) => {
  const { t } = useI18n();
  const formatDay = (date?: string) => (date ? format(new Date(date), 'EEE, d MMM yyyy') : undefined);
  const messageHref = `${counterpart.isClient ? ROUTES.BUSINESS_MESSAGES : ROUTES.MESSAGES}/${booking.conversation?.id}`;
  return (
    <ProductMain>
      <ProductSection>
        <div className="flex flex-wrap items-center gap-4">
          <span className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-tint font-display text-xl font-semibold text-ink">
            {counterpart.photo ? <Image src={counterpart.photo.thumbnail} alt="" fill sizes="56px" className="object-cover" /> : counterpart.name.slice(0, 1)}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-display text-xl font-semibold tracking-tight text-ink">{counterpart.name}</span>
            <span className="block text-sm text-muted">{counterpart.role}</span>
          </span>
          {booking.conversation && (
            <Link
              href={messageHref}
              className="inline-flex h-11 items-center gap-2 rounded-control border border-line px-4 text-[15px] font-semibold text-ink no-underline hover:border-ink"
            >
              <MessageCircle className="size-4" aria-hidden />
              {t('BookingDetailsContent.message')}
            </Link>
          )}
        </div>
      </ProductSection>
      <ProductSection title={t('BookingDetailsContent.trip')}>
        <FactList
          facts={[
            { label: t('BookRequest.details.checkIn'), value: formatDay(booking.from) },
            { label: t('BookRequest.details.checkOut'), value: formatDay(booking.to) },
            { label: t('BookRequest.details.guests'), value: booking.guests },
            { label: t('BookingDetailsContent.booking.date'), value: formatDay(booking.insertedAt) },
          ]}
        />
      </ProductSection>
      {booking.cancellation && (
        <ProductSection title={t('BookRequest.cancellation.title')}>
          <p className="m-0 mb-3 text-sm text-muted">{t(`BookingDetailsContent.season.${booking.isHighSeason ? 'high' : 'low'}`)}</p>
          <CancellationPolicy cancellation={booking.cancellation} />
        </ProductSection>
      )}
    </ProductMain>
  );
};

export default BookingDetailsContent;
