import useI18n from 'i18n/use-i18n';
import type * as Api from 'utils/shapes/api-types';

export const isInUse = (impact?: Api.GeoImpact): impact is Api.GeoImpact => !!impact && impact.places + impact.crew + impact.yachts + impact.upcomingBookings > 0;

export default function useImpactText() {
  const { t } = useI18n();
  return ({ places, crew, yachts, upcomingBookings }: Api.GeoImpact) =>
    [
      t('admin.impact.places', { smart_count: places }),
      t('admin.impact.crew', { smart_count: crew }),
      t('admin.impact.yachts', { smart_count: yachts }),
      t('admin.impact.bookings', { smart_count: upcomingBookings }),
    ].join(' · ');
}
