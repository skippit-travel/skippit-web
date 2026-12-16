import Link from 'next/link';
import { CalendarDays } from 'lucide-react';
import ROUTES from 'utils/vars/routes';
import useCrewListings from 'hooks/listings/use-crew-listings';
import { secondaryButtonClass } from 'components/general/button/button-class';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import useI18n from 'i18n/use-i18n';
import LayoutDefault from 'components/layout/layout-default';
import useBusinessBookings from 'hooks/booking/use-business-bookings';
import BusinessBookingsList from 'components/bookings/list/business-bookings-list';

const BusinessBookingsPage = () => {
  const { t } = useI18n();
  const { crews } = useCrewListings();
  const { bookings, ...list } = useBusinessBookings();
  return (
    <LayoutDefault isBusinessView>
      <div className="mx-auto w-full max-w-5xl">
        <p className="mb-2 text-xs font-bold tracking-widest text-muted uppercase">{t('BusinessDashboard.eyebrow')}</p>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-ink">{t('BusinessDashboard.title')}</h1>
          {crews.length === 1 && (
            <Link href={ROUTES.LISTING_CREW_AVAILABILITY(crews[0].id)} className={secondaryButtonClass}>
              <CalendarDays aria-hidden className="size-4" />
              {t('CrewListingTeaser.availability')}
            </Link>
          )}
        </div>
        <BusinessBookingsList data={bookings} {...list} />
      </div>
    </LayoutDefault>
  );
};

export default withAuth(BusinessBookingsPage, [Permission.BUSINESS]);
