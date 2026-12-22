import { Bath, BedDouble, BedSingle, Check, ChevronDown, ShipWheel, UsersRound } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import Product from 'utils/vars/product';
import { OfferDef } from 'utils/shapes/offer-shape';
import YachtDeparture from 'components/public/product/yacht/yacht-departure';
import YachtSpecifications from 'components/public/product/yacht/yacht-specifications';
import { YachtDef } from 'utils/shapes/product/yacht-shape';
import ProductMain from 'components/public/product/product-main';
import ProductAside from 'components/public/product/product-aside';
import ProductSection from 'components/public/product/product-section';
import ProductContainer, { ProductHeading } from 'components/public/product/product-container';
import ProductAvailabilityWidget from 'components/public/product/product-availability-widget';
import { placeHint } from 'utils/helpers/location-helpers';
import type { PlaceDef } from 'utils/shapes/commons/location-shapes';

type Props = {
  data: YachtDef;
  point: PlaceDef;
  points: PlaceDef[];
  from?: string;
  to?: string;
  guests: number | '';
  availableDates: Date[];
  offer?: OfferDef | null;
  onBook: () => void;
};

const PricedOptions = ({ items }: { items: NonNullable<YachtDef['extraServices']> }) => {
  const { t, formatCurrency } = useI18n();
  return (
    <ul className="divide-y divide-line">
      {items.map(item => (
        <li key={item.id} className="flex flex-wrap justify-between gap-2 py-3">
          <span>
            {item.label}
            {item.obligatory && <span className="ml-1 text-sm text-muted">({t('yacht.required')})</span>}
          </span>
          <span className="font-bold text-ink">
            {formatCurrency(Number(item.amount))} <span className="text-sm font-normal text-muted">{item.priceMeasure}</span>
          </span>
        </li>
      ))}
    </ul>
  );
};

const Yacht = ({ data, point, points, from, to, guests, availableDates, offer, onBook }: Props) => {
  const { t } = useI18n();
  const schedules = data.departures.filter(item => item.departure.ref === point.ref);
  const schedule =
    schedules.find(item => !!from && (!item.validFrom || item.validFrom <= from) && (!item.validTo || from < item.validTo)) ?? schedules[0];
  const trip = offer ? data.trips?.find(item => item.departure.ref === point.ref) : undefined;
  const capacity = [
    { icon: UsersRound, label: data.maxPersons ? t('yacht.capacity.guests', { smart_count: data.maxPersons }) : undefined },
    { icon: BedDouble, label: data.cabins ? t('yacht.capacity.cabins', { smart_count: data.cabins }) : undefined },
    { icon: BedSingle, label: data.berths ? t('yacht.capacity.berths', { smart_count: data.berths }) : undefined },
    { icon: Bath, label: data.wc ? t('yacht.capacity.bathrooms', { smart_count: data.wc }) : undefined },
  ];

  return (
    <ProductContainer type={Product.YACHT} images={data.images}>
      <ProductMain>
        <ProductSection>
          <ProductHeading
            name={data.name}
            type={[data.category?.name, data.charterType && t(`yacht.charter.${data.charterType}`)].filter(Boolean).join(' / ')}
            location={[point.name, ...point.ancestors].join(', ')}
            facts={capacity}
          />
          {data.description && <p className="mt-6 leading-relaxed whitespace-pre-line">{data.description}</p>}
          {data.charterType === 'BAREBOAT' && (
            <div className="mt-6 flex items-center gap-4 rounded-2xl bg-tint/70 p-5">
              <ShipWheel size={34} strokeWidth={1.5} className="shrink-0 text-ink/80" aria-hidden="true" />
              <div>
                <h3 className="font-bold text-ink">{t('yacht.needSkipper')}</h3>
                <p className="mt-1 text-[15px] text-muted">{t('yacht.chooseSkipper')}</p>
              </div>
            </div>
          )}
        </ProductSection>

        <YachtSpecifications data={data} />

        {!!data.equipmentCategories?.length && (
          <ProductSection title={t('yacht.equipment')}>
            <div className="divide-y divide-line">
              {data.equipmentCategories.map((cat, index) => (
                <details key={cat.name} open={index === 0} className="group py-4 first:pt-0 last:pb-0">
                  <summary className="flex cursor-pointer items-center justify-between gap-2 font-bold text-ink">
                    {cat.name}
                    <ChevronDown size={18} className="group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <ul className="mt-4 grid grid-cols-2 gap-4 text-[15px]">
                    {cat.equipment.map(item => (
                      <li key={item.id} className="flex items-start gap-2">
                        <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-ink/75" />
                        {item.name}
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </ProductSection>
        )}

        <YachtDeparture point={point} schedule={schedule} trip={trip} from={from} to={to} />

        {!!data.extraServices?.length && (
          <ProductSection title={t('yacht.extra.services')}>
            <PricedOptions items={data.extraServices} />
          </ProductSection>
        )}

        {!!data.extraEquipment?.length && (
          <ProductSection title={t('yacht.extra.options')}>
            <PricedOptions items={data.extraEquipment} />
          </ProductSection>
        )}
      </ProductMain>
      <ProductAside>
        <ProductAvailabilityWidget
          type={Product.YACHT}
          from={from}
          to={to}
          guests={guests}
          maxGuests={data.maxPersons}
          departure={point.ref}
          departures={points.map(item => ({ label: item.name, value: item.ref, hint: placeHint(item) }))}
          availableDates={availableDates}
          offer={offer}
          onBook={onBook}
        />
      </ProductAside>
    </ProductContainer>
  );
};

export default Yacht;
