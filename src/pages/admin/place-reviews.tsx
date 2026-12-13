import { useState } from 'react';
import useSWR from 'swr';
import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import LayoutCms from 'components/layout/cms/layout-cms';
import usePlaceReviews from 'hooks/cms/use-place-reviews';
import { primaryButtonClass, secondaryButtonClass, smallButtonClass } from 'components/general/button/button-class';
import type { AdminPlaceDef, CountryDef } from 'utils/shapes/commons/location-shapes';
import type * as Api from 'utils/shapes/api-types';

const NO_COUNTRIES: CountryDef[] = [];
const NO_PLACES: AdminPlaceDef[] = [];
const controlClass = 'h-11 rounded-control border border-line bg-white px-3 font-sans text-[15px] text-body outline-none focus:border-focus focus:ring-3 focus:ring-focus/20';

type Option = { value: string; label: string };

type ReviewProps = {
  review: Api.AdminPlaceReviewResponse;
  parents: Option[];
  onDecide: (id: number, decision: Api.PlaceReviewDecision) => void;
};

const Review = ({ review, parents, onDecide }: ReviewProps) => {
  const { t, formatDate } = useI18n();
  const [parent, setParent] = useState('');
  const [name, setName] = useState(review.supplierName ?? '');
  const where = [review.region, review.country].filter(Boolean).join(', ');
  return (
    <section className="flex flex-col gap-4 rounded-panel border border-line p-6">
      <div>
        <h2 className="m-0 text-lg font-semibold text-ink">
          {t('admin.placeReviews.title', { name: review.supplierName ?? review.externalKey, kind: t(`admin.placeReviews.kind.${review.kind}`) })}
        </h2>
        <p className="m-0 mt-1 text-[15px] text-muted">
          {t('admin.placeReviews.source', { connection: review.connectionName, key: review.externalKey, where })}
        </p>
      </div>
      <p className="m-0 text-[15px]">
        <span className="font-semibold text-ink">{t(`admin.placeReviews.reason.${review.reason}`)}</span>
        {` ${review.detail}`}
      </p>
      {review.affected.length > 0 && (
        <p className="m-0 text-[15px] text-body">{t('admin.placeReviews.affected', { yachts: review.affected.join(', ') })}</p>
      )}
      {!review.open && review.resolution && (
        <p className="m-0 text-[15px] text-muted">
          {t('admin.placeReviews.resolved', { resolution: review.resolution, date: review.resolvedAt ? formatDate(new Date(review.resolvedAt), 'd MMM yyyy HH:mm') : '' })}
        </p>
      )}
      {review.open && (
        <>
          {review.candidates.length > 0 && (
            <div className="flex flex-col gap-2">
              <h3 className="m-0 text-base font-semibold text-ink">{t('admin.placeReviews.candidates')}</h3>
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {review.candidates.map(candidate => (
                  <li key={candidate.ref} className="flex flex-wrap items-center justify-between gap-3">
                    <span>{[candidate.name, ...candidate.ancestors].join(' · ')}</span>
                    <button type="button" onClick={() => onDecide(review.id, { action: 'LINK', place: candidate.ref })} className={smallButtonClass}>
                      {t('admin.placeReviews.link')}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="flex flex-col gap-2">
            <h3 className="m-0 text-base font-semibold text-ink">{t('admin.placeReviews.create')}</h3>
            <div className="flex flex-wrap gap-3">
              <select aria-label={t('admin.field.parent')} value={parent} onChange={event => setParent(event.target.value)} className={controlClass}>
                <option value="">{t('admin.field.parent.select')}</option>
                {parents.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
              <input aria-label={t('admin.field.name')} value={name} onChange={event => setName(event.target.value)} className={controlClass} />
              <button
                type="button"
                disabled={!parent || !name.trim()}
                onClick={() => onDecide(review.id, { action: 'CREATE', parent, name: name.trim() })}
                className={primaryButtonClass}
              >
                {t('admin.placeReviews.createSubmit')}
              </button>
            </div>
          </div>
          <button type="button" onClick={() => onDecide(review.id, { action: 'EXCLUDE' })} className={`${secondaryButtonClass} self-start`}>
            {t('admin.placeReviews.exclude')}
          </button>
        </>
      )}
    </section>
  );
};

const AdminPlaceReviewsPage = () => {
  const { t } = useI18n();
  const { reviews, decide } = usePlaceReviews();
  const [openOnly, setOpenOnly] = useState(true);
  const { data: countries = NO_COUNTRIES } = useSWR<CountryDef[]>(paths.adminCountries);
  const { data: places = NO_PLACES } = useSWR<AdminPlaceDef[]>(paths.adminPlaces);
  const parents = [
    ...countries.map(country => ({ value: `country:${country.id}`, label: country.nameTranslations?.textEN ?? country.name })),
    ...places
      .filter(place => place.kind !== 'DEPARTURE_POINT')
      .map(place => ({ value: place.ref, label: [place.name, ...place.ancestors].join(' · ') })),
  ];
  const shown = openOnly ? reviews.filter(review => review.open) : reviews;
  const filterButton = (label: string, value: boolean) => (
    <button type="button" aria-pressed={openOnly === value} onClick={() => setOpenOnly(value)} className={openOnly === value ? primaryButtonClass : secondaryButtonClass}>
      {t(label)}
    </button>
  );
  return (
    <LayoutCms title={t('admin.nav.placeReviews')}>
      <div className="mb-4 flex gap-3">
        {filterButton('admin.placeReviews.filter.open', true)}
        {filterButton('admin.placeReviews.filter.all', false)}
      </div>
      <div className="flex flex-col gap-4">
        {shown.length === 0 && <p className="m-0 text-[15px] text-muted">{t('admin.placeReviews.none')}</p>}
        {shown.map(review => <Review key={review.id} review={review} parents={parents} onDecide={decide} />)}
      </div>
    </LayoutCms>
  );
};

export default withAuth(AdminPlaceReviewsPage, [Permission.ADMIN]);
