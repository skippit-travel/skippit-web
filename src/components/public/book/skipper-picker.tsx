import useSWR from 'swr';
import useI18n from 'i18n/use-i18n';
import { paths } from 'actions/paths';
import { useIdToken } from 'auth/auth-store';
import usePages from 'hooks/use-pages';
import type { YachtDef } from 'utils/shapes/product/yacht-shape';
import type { SkipperTeaserDef } from 'utils/shapes/product/skipper-def';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import { transformProfileTeaser } from 'utils/transform/transform-profile';
import Avatar from 'components/general/avatar';
import ProductSection from 'components/public/product/product-section';

type Props = {
  yachtId: string;
  from: string;
  to: string;
  selected?: SkipperTeaserDef;
  onSelect: (skipper?: SkipperTeaserDef) => void;
};

const rowClass =
  'flex cursor-pointer items-center gap-4 rounded-control border border-line p-4 text-[15px] has-checked:border-ink has-focus-visible:ring-3 has-focus-visible:ring-focus/20';

const SkipperPicker = ({ yachtId, from, to, selected, onSelect }: Props) => {
  const { t } = useI18n();
  const { data: yacht } = useSWR<YachtDef>(paths.productYacht(yachtId));
  const { id: me } = useIdToken();
  const marina = yacht?.location;
  const { items, hasMore, loadMore } = usePages<SkipperTeaserDef>(
    marina?.code ? paths.searchCrew : null,
    { locations: marina?.code, types: 'SKIPPER', from, to, size: 5 }
  );
  if (!marina?.code || !items) return null;
  const skippers = items.filter(skipper => skipper.user.id !== me);

  return (
    <ProductSection title={t('SkipperPicker.title')}>
      <p className="m-0 mb-4 text-[15px] text-muted">
        {t(skippers.length ? 'SkipperPicker.description' : 'SkipperPicker.none', { marina: marina.name })}
      </p>
      {skippers.length > 0 && (
        <div className="flex flex-col gap-3">
          <label className={rowClass}>
            <input type="radio" name="skipper" checked={!selected} onChange={() => onSelect(undefined)} className="size-5 shrink-0 accent-ink" />
            <span className="font-semibold text-ink">{t('SkipperPicker.without')}</span>
          </label>
          {skippers.map(transformProfileTeaser).map(skipper => (
            <label key={skipper.id} className={rowClass}>
              <input type="radio" name="skipper" checked={selected?.id === skipper.id} onChange={() => onSelect(skipper)} className="size-5 shrink-0 accent-ink" />
              <Avatar name={skipper.name} photo={skipper.user.photo} className="size-12 text-lg" />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold text-ink">{skipper.name}</span>
                <span className="block text-sm text-muted">
                  {skipper.completedTrips ? t('BusinessProfileTeaser.completedTrips', { smart_count: skipper.completedTrips }) : t('BusinessProfileTeaser.newMember')}
                </span>
              </span>
              {skipper.offer && <span className="font-semibold text-ink">{formatCurrency(skipper.offer.total)}</span>}
            </label>
          ))}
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
