import { MapPin } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import { format } from 'utils/date';
import Product from 'utils/vars/product';
import { OfferDef } from 'utils/shapes/offer-shape';
import Gallery from 'components/general/photo/gallery';
import GoogleMap from 'components/general/map/google-map';
import { YachtDef } from 'utils/shapes/product/yacht-shape';
import ProductMain from 'components/public/product/product-main';
import ProductAside from 'components/public/product/product-aside';
import ProductSection from 'components/public/product/product-section';
import ProductContainer from 'components/public/product/product-container';
import ProductAvailabilityWidget from 'components/public/product/product-availability-widget';
import ProductAvailabilityWidgetMobile from 'components/public/product/product-availability-widget-mobile';

type Props = {
  data: YachtDef;
  from?: string;
  to?: string;
  guests: number | '';
  availableDates: Date[];
  offer?: OfferDef | null;
  onBook: () => void;
};

const PricedOptions = ({ items }: { items: NonNullable<YachtDef['extraServices']> }) => (
  <ul className="m-0 flex list-none flex-col divide-y divide-line rounded-panel border border-line p-0">
    {items.map(item => (
      <li key={item.id} className="flex justify-between gap-4 px-4 py-3 text-[15px]">
        <span>{item.label}</span>
        <span className="shrink-0 text-muted">€ {item.amount} {item.priceMeasure}</span>
      </li>
    ))}
  </ul>
);

const FactList = ({ facts }: { facts: { label: string; value?: string | number }[] }) => (
  <dl className="m-0 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
    {facts.filter(fact => fact.value).map(fact => (
      <div key={fact.label}>
        <dt className="text-sm text-muted">{fact.label}</dt>
        <dd className="m-0 mt-0.5 text-base font-medium text-ink">{fact.value}</dd>
      </div>
    ))}
  </dl>
);

const Yacht = ({ data, from, to, guests, availableDates, offer, onBook }: Props) => {
  const { t } = useI18n();
  const now = format(new Date(), 'yyyy-MM-dd');
  const checkIn = data.checkInTime ? format(new Date(`${now} ${data.checkInTime}`), 'h:mm aaa') : undefined;
  const checkOut = data.checkOutTime ? format(new Date(`${now} ${data.checkOutTime}`), 'h:mm aaa') : undefined;
  const capacity = [
    data.maxPersons && t('yacht.capacity.guests', { smart_count: data.maxPersons }),
    data.cabins && t('yacht.capacity.cabins', { smart_count: data.cabins }),
    data.berths && t('yacht.capacity.berths', { smart_count: data.berths }),
    data.wc && t('yacht.capacity.bathrooms', { smart_count: data.wc }),
  ].filter(Boolean);

  return (
    <>
      {!!data.images?.length && (
        <div className="mb-10">
          <Gallery images={data.images} />
        </div>
      )}
      <ProductContainer>
        <ProductMain>
          <ProductSection>
            <h1 className="m-0 font-display text-4xl font-bold tracking-tight text-ink lg:text-5xl">{data.name}</h1>
            {data.location && (
              <p className="m-0 mt-3 flex items-center gap-1.5 text-[15px] text-muted">
                <MapPin size={16} aria-hidden="true" />
                {data.location.name}
              </p>
            )}
            {capacity.length > 0 && <p className="m-0 mt-2 text-base text-body">{capacity.join(' · ')}</p>}
          </ProductSection>

          {!!data.equipmentCategories?.length && (
            <ProductSection title={t('yacht.equipment')}>
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {data.equipmentCategories.map(cat => (
                  <div key={cat.name}>
                    <h3 className="m-0 mb-2 text-base font-semibold text-ink">{cat.name}</h3>
                    <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[15px]">
                      {cat.equipment.map(item => <li key={item.id}>{item.name}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </ProductSection>
          )}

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

          <ProductSection title={t('yacht.check.title')}>
            <FactList
              facts={[
                { label: t('yacht.check.in.time'), value: checkIn },
                { label: t('yacht.check.out.time'), value: checkOut },
                { label: t('yacht.check.in.days'), value: data.checkInDays?.join(', ') },
                { label: t('yacht.check.out.days'), value: data.checkOutDays?.join(', ') },
              ]}
            />
          </ProductSection>

          {data.location && (
            <ProductSection title={t('yacht.location')}>
              <div className="overflow-hidden rounded-panel">
                <GoogleMap
                  lat={data.location.latitude}
                  lng={data.location.longitude}
                  markerTitle={data.location.name}
                  style={{ width: '100%', height: '420px' }}
                />
              </div>
            </ProductSection>
          )}

          <ProductSection title={t('yacht.specifications')}>
            <FactList
              facts={[
                { label: t('yacht.spec.length'), value: data.model?.length },
                { label: t('yacht.spec.beam'), value: data.model?.beam },
                { label: t('yacht.spec.draught'), value: data.draught },
                { label: t('yacht.spec.sail'), value: data.sailType?.name },
                { label: t('yacht.spec.engine'), value: data.enginePower },
                { label: t('yacht.spec.fuel'), value: data.fuelTank },
                { label: t('yacht.spec.water'), value: data.waterTank },
              ]}
            />
          </ProductSection>
        </ProductMain>
        <ProductAside>
          <ProductAvailabilityWidget
            type={Product.YACHT}
            from={from}
            to={to}
            guests={guests}
            availableDates={availableDates}
            offer={offer}
            onBook={onBook}
          />
          <ProductAvailabilityWidgetMobile from={from} to={to} availableDates={availableDates} offer={offer} onBook={onBook} />
        </ProductAside>
      </ProductContainer>
    </>
  );
};

export default Yacht;
