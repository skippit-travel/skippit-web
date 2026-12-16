import { Anchor, ExternalLink, Sailboat } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import { getPublicConfig } from 'utils/public-config';
import { parseDateOnly } from 'utils/date';
import GoogleMap from 'components/general/map/google-map';
import ProductSection from 'components/public/product/product-section';
import type * as Api from 'utils/shapes/api-types';
import type { PlaceDef } from 'utils/shapes/commons/location-shapes';

type Props = {
  point: PlaceDef;
  schedule?: Api.YachtDepartureResponse;
  trip?: Api.YachtTripResponse;
  from?: string;
  to?: string;
};

const YachtDeparture = ({ point, schedule, trip, from, to }: Props) => {
  const { t, formatDate } = useI18n();
  const { latitude, longitude } = point;
  const coordinates = latitude != null && longitude != null;
  const map = coordinates && !!getPublicConfig().googleMapsApiKey;
  const legs = [
    {
      key: 'in',
      icon: Sailboat,
      place: point,
      date: trip && from,
      time: trip?.checkInTime ?? schedule?.checkInTime,
      days: schedule?.checkInDays,
    },
    {
      key: 'out',
      icon: Anchor,
      place: trip?.returnPoint ?? schedule?.returnPoint,
      date: trip && to,
      time: trip?.checkOutTime ?? schedule?.checkOutTime,
      days: schedule?.checkOutDays,
    },
  ];

  return (
    <ProductSection title={t('yacht.check.title')}>
      <div className={`grid overflow-hidden rounded-2xl bg-tint/60 ${map ? 'sm:grid-cols-[1fr_1.28fr]' : ''}`}>
        {map && (
          <div className="min-h-48">
            <GoogleMap lat={latitude} lng={longitude} markerTitle={point.name} style={{ width: '100%', height: '100%' }} />
          </div>
        )}
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-lg font-semibold tracking-tight text-ink">{point.name}</h3>
            {coordinates && (
              <a
                className="inline-flex items-center gap-1 text-sm font-bold text-ink underline underline-offset-2"
                href={`https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`}
                target="_blank"
                rel="noopener"
              >
                {t('yacht.openMap')}
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </div>
          <dl className="divide-y divide-line">
            {legs.map(({ key, icon: Icon, place, date, time, days }) => {
              const differentPort = place && place.ref !== point.ref;
              if (!time && !days?.length && !date && !differentPort) return null;
              return (
                <div key={key} className="flex gap-3 py-4 last:pb-0">
                  <Icon size={22} strokeWidth={1.6} aria-hidden="true" className="shrink-0 text-ink/80" />
                  <div className="min-w-0">
                    <dt className="text-sm text-muted">
                      {t(key === 'in' ? 'BusinessProfileCheckAvailability.check-in' : 'BusinessProfileCheckAvailability.check-out')}
                      {date && ` · ${formatDate(parseDateOnly(date), 'EEE, d MMM')}`}
                    </dt>
                    <dd className="font-bold text-ink">
                      {time?.slice(0, 5)}
                      {differentPort && <span className="block">{place.name}</span>}
                      {!!days?.length && (
                        <span className="block text-sm font-normal text-muted">
                          {days.length === 7 ? t('yacht.everyDay') : days.map(day => t(day)).join(', ')}
                        </span>
                      )}
                    </dd>
                  </div>
                </div>
              );
            })}
          </dl>
          {(schedule?.minNights || schedule?.weeklyRates) && (
            <p className="mt-4 border-t border-line pt-4 text-sm text-muted">
              {[
                schedule.minNights && `${t('yacht.check.min-nights')} · ${schedule.minNights}`,
                schedule.weeklyRates && t('yacht.check.weekly'),
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
          )}
        </div>
      </div>
    </ProductSection>
  );
};

export default YachtDeparture;
