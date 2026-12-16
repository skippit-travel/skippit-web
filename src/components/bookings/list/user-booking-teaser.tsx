import Image from 'next/image';
import Link from 'next/link';
import { MapPin, MessageCircle, Sailboat, ShipWheel } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import { parseDateOnly } from 'utils/date';
import ROUTES from 'utils/vars/routes';
import type BookingDef from 'utils/shapes/booking-def';
import { formatStayDay } from 'utils/helpers/booking-helpers';
import BookingBadges from 'components/bookings/booking-badges';
import BookingDay from 'components/bookings/list/booking-day';
import { secondaryButtonClass } from 'components/general/button/button-class';

const UserBookingTeaser = ({ booking, featured }: { booking: BookingDef; featured: boolean }) => {
  const { t, formatCurrency, formatDate } = useI18n();
  const { product, departure, conversation, companion } = booking;
  const dates = `${formatDate(parseDateOnly(booking.from), 'd MMM')} – ${formatDate(parseDateOnly(booking.to), 'd MMM yyyy')}`;
  const location = departure?.ancestors[0];
  const photo = product.type === 'SKIPPER' ? product.user.photo : product.image;
  const Icon = product.type === 'SKIPPER' ? ShipWheel : Sailboat;
  const showCheckIn =
    featured &&
    booking.checkInTime &&
    booking.bookStatus === 'APPROVED' &&
    booking.confirmation !== 'FAILED' &&
    booking.confirmation !== 'CANCELED';
  return (
    <article>
      <div
        className={
          featured
            ? `relative grid overflow-hidden rounded-panel border border-line ${product.type === 'SKIPPER' ? 'md:grid-cols-[40%_1fr]' : 'md:grid-cols-2'}`
            : 'relative flex gap-4 border-t border-line pt-6'
        }
      >
        <div
          className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-tint ${featured ? 'min-h-48 md:min-h-80' : 'size-20 rounded-panel sm:size-28'}`}
        >
          {photo ? (
            <Image
              src={photo.medium ?? photo.thumbnail}
              alt=""
              fill
              sizes={featured ? '(min-width: 768px) 512px, 100vw' : '112px'}
              className="object-cover object-[center_35%]"
            />
          ) : (
            <Icon className={featured ? 'size-24 text-ink/50' : 'size-9 text-ink/50'} strokeWidth={1.2} aria-hidden />
          )}
        </div>
        <div className={`flex min-w-0 flex-1 flex-col justify-center wrap-anywhere ${featured ? 'gap-5 p-5 sm:p-8' : 'gap-3'}`}>
          <Link href={`${ROUTES.TRIPS}/${booking.id}`} className="group flex flex-col gap-3 text-ink after:absolute after:inset-0">
            <span className="sr-only">{t('BookingDetailsContent.trip')}</span>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <BookingBadges
                bookStatus={booking.bookStatus}
                paymentStatus={booking.paymentStatus}
                requireApproval={booking.requireApproval}
                confirmation={booking.confirmation}
              />
              <span className="text-sm font-semibold text-muted">{dates}</span>
            </div>
            <div>
              <h2
                className={`font-display font-bold tracking-tight group-hover:underline ${featured ? 'text-3xl sm:text-4xl' : 'text-xl'}`}
              >
                {featured && location ? location : product.name}
              </h2>
              <p className="mt-1 flex items-center gap-1.5 text-muted">
                {departure && <MapPin className="size-4 shrink-0" aria-hidden />}
                {[departure?.name, t('BusinessBookingTeaser.guests', { smart_count: booking.guests })].filter(Boolean).join(' · ')}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                {featured && location && <strong className="block text-lg">{product.name}</strong>}
                <span className="text-sm text-muted">
                  {t(product.type === 'SKIPPER' ? 'ProductSummary.skipper' : 'ProductSummary.yacht')} · <span>#{booking.id}</span>
                </span>
                {companion && (
                  <span className="block text-sm text-muted">
                    {t('CompanionBooking.title')} · {companion.product.name}
                  </span>
                )}
              </div>
              <strong className="text-lg tabular-nums">{formatCurrency(booking.offer.total / 100)}</strong>
            </div>
          </Link>
          {featured && (
            <div className="flex flex-wrap gap-3">
              <span aria-hidden className="inline-flex h-11 items-center rounded-control bg-ink px-5 font-bold text-white">
                {t('BookingDetailsContent.trip')}
              </span>
              {conversation && (
                <Link href={`${ROUTES.MESSAGES}/${conversation.id}`} className={`relative ${secondaryButtonClass}`}>
                  <MessageCircle aria-hidden className="size-4" />
                  {t('BookingDetailsContent.message')}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
      {showCheckIn && (
        <div className="mt-7 flex items-center gap-4">
          <BookingDay day={booking.from} />
          <div>
            <h3 className="font-display text-lg font-bold text-ink">
              {[t('BookRequest.details.checkIn'), departure?.name].filter(Boolean).join(' · ')}
            </h3>
            <p className="text-muted">{formatStayDay(formatDate, booking.from, booking.checkInTime)}</p>
          </div>
        </div>
      )}
    </article>
  );
};

export default UserBookingTeaser;
