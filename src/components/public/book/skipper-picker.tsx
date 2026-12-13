import useI18n from 'i18n/use-i18n';
import { paths } from 'actions/paths';
import usePages from 'hooks/use-pages';
import type { PlaceDef } from 'utils/shapes/commons/location-shapes';
import type { SkipperTeaserDef } from 'utils/shapes/product/skipper-def';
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
  'flex cursor-pointer items-center gap-4 rounded-control border border-line p-4 text-[15px] has-checked:border-ink has-focus-visible:ring-3 has-focus-visible:ring-focus/20';

const SkipperPicker = ({ departure, skippers, selected, onSelect }: Props) => {
  const { t, formatCurrency } = useI18n();
  const { items, hasMore, loadMore } = skippers;
  if (!items) return null;
  const listed = items.map(transformProfileTeaser);
  const rows = selected && !listed.some(skipper => skipper.id === selected.id) ? [selected, ...listed] : listed;

  return (
    <ProductSection title={t('SkipperPicker.title')}>
      <p className="m-0 mb-4 text-[15px] text-muted">
        {t(items.length ? 'SkipperPicker.description' : 'SkipperPicker.none', { marina: departure.name })}
      </p>
      {items.length > 0 && (
        <div className="flex flex-col gap-3">
          <label className={rowClass}>
            <input type="radio" name="skipper" checked={!selected} onChange={() => onSelect(undefined)} className="size-5 shrink-0 accent-ink" />
            <span className="font-semibold text-ink">{t('SkipperPicker.without')}</span>
          </label>
          {rows.map(skipper => {
            const { offer } = selected?.id === skipper.id ? selected : skipper;
            return (
              <label key={skipper.id} className={rowClass}>
                <input type="radio" name="skipper" checked={selected?.id === skipper.id} onChange={() => onSelect(skipper)} className="size-5 shrink-0 accent-ink" />
                <Avatar name={skipper.name} photo={skipper.user.photo} className="size-12 text-lg" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold text-ink">{skipper.name}</span>
                  <span className="block text-sm text-muted">
                    {skipper.completedTrips ? t('BusinessProfileTeaser.completedTrips', { smart_count: skipper.completedTrips }) : t('BusinessProfileTeaser.newMember')}
                  </span>
                </span>
                {offer && <span className="font-semibold text-ink">{formatCurrency(offer.total)}</span>}
              </label>
            );
          })}
          {hasMore && (
            <button type="button" onClick={loadMore} className="cursor-pointer self-start border-0 bg-transparent p-0 font-sans text-[15px] font-semibold text-primary hover:underline">
              {t('SkipperPicker.more')}
            </button>
          )}
        </div>
      )}
    </ProductSection>
  );
};

export default SkipperPicker;
