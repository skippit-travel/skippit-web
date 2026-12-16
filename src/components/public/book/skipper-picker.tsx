import Link from 'next/link';
import { ArrowUpRight, LoaderCircle } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import { paths } from 'actions/paths';
import usePages from 'hooks/use-pages';
import type { PlaceDef } from 'utils/shapes/commons/location-shapes';
import type { SkipperTeaserDef } from 'utils/shapes/product/skipper-def';
import ROUTES from 'utils/vars/routes';
import { transformProfileTeaser } from 'utils/transform/transform-profile';
import Avatar from 'components/general/avatar';
import ProductSection from 'components/public/product/product-section';

export const useEligibleSkippers = (yachtId?: string, departure?: PlaceDef, from?: string, to?: string, guests?: string) =>
  usePages<SkipperTeaserDef>(yachtId && departure && from && to && guests ? paths.productYachtSkippers(yachtId) : null, {
    departure: departure?.ref,
    from,
    to,
    guests,
    size: 5,
  });

type Props = {
  departure: PlaceDef;
  skippers: ReturnType<typeof useEligibleSkippers>;
  selected?: SkipperTeaserDef;
  onSelect: (skipper?: SkipperTeaserDef) => void;
};

const rowClass =
  'flex cursor-pointer items-center gap-2.5 rounded-panel border border-line p-3 hover:border-muted has-checked:border-ink has-checked:bg-tint has-focus-visible:ring-3 has-focus-visible:ring-focus/20 sm:gap-4 sm:px-5 sm:py-4';

const SkipperPicker = ({ departure, skippers, selected, onSelect }: Props) => {
  const { t, formatCurrency } = useI18n();
  const { items, hasMore, loadMore, error, mutate } = skippers;
  const listed = items?.map(transformProfileTeaser) ?? [];
  const rows = selected && !listed.some(skipper => skipper.id === selected.id) ? [selected, ...listed] : listed;

  return (
    <ProductSection title={t('SkipperPicker.title')}>
      {error && (
        <div role="alert" className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-control bg-danger-tint p-4 text-danger">
          {t('SkipperPicker.failed')}
          <button type="button" className="cursor-pointer font-bold underline" onClick={() => mutate()}>
            {t('BookRequest.retry')}
          </button>
        </div>
      )}
      {!items && !error && (
        <p role="status" className="flex items-center gap-2 text-muted">
          <LoaderCircle aria-hidden className="size-5 animate-spin" />
          {t('SkipperPicker.loading')}
        </p>
      )}
      {items && !error && (
        <p className="-mt-2 mb-4 text-muted">
          {t(rows.length ? 'SkipperPicker.description' : 'SkipperPicker.none', { marina: departure.name })}
        </p>
      )}
      {rows.length > 0 && (
        <fieldset className="flex min-w-0 flex-col gap-3">
          <legend className="sr-only">{t('SkipperPicker.title')}</legend>
          <label className={rowClass}>
            <input
              type="radio"
              name="skipper"
              checked={!selected}
              onChange={() => onSelect(undefined)}
              className="size-5 shrink-0 accent-ink"
            />
            <span className="flex-1 font-bold text-ink">{t('SkipperPicker.without')}</span>
            <span className="text-muted">{formatCurrency(0)}</span>
          </label>
          {rows.map(skipper => {
            const { offer } = selected?.id === skipper.id ? selected : skipper;
            return (
              <label key={skipper.id} className={rowClass}>
                <input
                  type="radio"
                  name="skipper"
                  checked={selected?.id === skipper.id}
                  onChange={() => onSelect(skipper)}
                  className="size-5 shrink-0 accent-ink"
                />
                <Avatar name={skipper.name} photo={skipper.user.photo} className="size-10 text-lg sm:size-12" />
                <span className="min-w-0 flex-1">
                  <span className="block font-bold wrap-anywhere text-ink">{skipper.name}</span>
                  <span className="block text-sm text-muted">
                    {skipper.completedTrips
                      ? t('BusinessProfileTeaser.completedTrips', { smart_count: skipper.completedTrips })
                      : t('BusinessProfileTeaser.newMember')}
                  </span>
                </span>
                {offer && (
                  <span className="font-bold text-ink">
                    + <span>{formatCurrency(offer.total)}</span>
                  </span>
                )}
              </label>
            );
          })}
          <div className="flex flex-wrap justify-between gap-3 font-bold text-primary">
            {selected && (
              <Link
                href={ROUTES.PROFILES_ID(selected.id)}
                target="_blank"
                className="inline-flex items-center gap-1 wrap-anywhere hover:underline"
              >
                {t('SkipperPicker.profile', { name: selected.name })}
                <ArrowUpRight aria-hidden className="size-4 shrink-0" />
              </Link>
            )}
            {hasMore && (
              <button type="button" onClick={loadMore} className="cursor-pointer hover:underline">
                {t('SkipperPicker.more')}
              </button>
            )}
          </div>
        </fieldset>
      )}
    </ProductSection>
  );
};

export default SkipperPicker;
