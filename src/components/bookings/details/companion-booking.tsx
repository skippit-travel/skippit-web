import Link from 'next/link';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import type * as Api from 'utils/shapes/api-types';
import BookingBadges from 'components/bookings/booking-badges';

type Props = { companion: Api.CompanionBookingResponse; isClient: boolean };

const CompanionBooking = ({ companion, isClient }: Props) => {
  const { t } = useI18n();
  const type = 'user' in companion.product ? 'skipper' : 'yacht';
  const name = `${t(`ProductSummary.${type}`)}: ${companion.product.name}`;
  return (
    <div className="flex flex-col gap-3 text-[15px]">
      <div className="flex flex-wrap items-center gap-3">
        {isClient ? <span className="font-semibold text-ink">{name}</span> : <Link href={`${ROUTES.TRIPS}/${companion.id}`} className="font-semibold underline">{name}</Link>}
        <BookingBadges bookStatus={companion.bookStatus} />
      </div>
      {companion.endsWithThisBooking && <p className="m-0 text-muted">{t('CompanionBooking.endsTogether')}</p>}
    </div>
  );
};

export default CompanionBooking;
