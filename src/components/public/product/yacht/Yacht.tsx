import { format } from 'utils/date';
import Product from 'utils/vars/Product';
import Sticky from 'components/general/Sticky';
import Divider from 'components/general/Divider';
import { PinIcon } from 'components/general/icons';
import { OfferDef } from 'utils/shapes/OfferShape';
import Marker from 'components/general/map/Marker';
import Gallery from 'components/general/photo/Gallery';
import GoogleMap from 'components/general/map/GoogleMap';
import { YachtDef } from 'utils/shapes/product/YachtShape';
import ProductMain from 'components/public/product/ProductMain';
import ProductAside from 'components/public/product/ProductAside';
import Typography from 'components/general/typography/Typography';
import ProductSection from 'components/public/product/ProductSection';
import ProductContainer from 'components/public/product/ProductContainer';
import SpecificationItem from 'components/public/product/yacht/SpecificationItem';
import ProductAvailabilityWidget from 'components/public/product/ProductAvailabilityWidget';
import ProductAvailabilityWidgetMobile from 'components/public/product/ProductAvailabilityWidgetMobile';
import styles from 'components/public/product/yacht/Yacht.module.css';

type Props = {
  data: YachtDef;
  from?: string;
  to?: string;
  guests: number | '';
  availableDates: Date[];
  offer?: OfferDef | null;
  onBook: () => void;
};

const Yacht = ({ data, from, to, guests, availableDates, offer, onBook }: Props) => {
  const now = format(new Date(), 'yyyy-MM-dd');
  const checkIn = data.checkInTime ? format(new Date(`${now} ${data.checkInTime}`), 'h:mm aaa') : undefined;
  const checkOut = data.checkOutTime ? format(new Date(`${now} ${data.checkOutTime}`), 'h:mm aaa') : undefined;
  return (
    <ProductContainer>
      <ProductMain>
        {!!data.images?.length && (
          <ProductSection>
            <Gallery images={data.images} />
          </ProductSection>
        )}

        <ProductSection>
          <div className={styles.nameSpecs}>
            <Typography variant="h1" className={styles.name}>
              {data.name}
            </Typography>
            {data.location && (
              <Typography variant="body2" component="span" className={styles.location}>
                <PinIcon fontSize="small" />
                {data.location.name}
              </Typography>
            )}
            <ul className={styles.capacitySpecs}>
              {data.maxPersons && <li className={styles.capacitySpecsItem}>{data.maxPersons} people</li>}
              {data.berths && <li className={styles.capacitySpecsItem}>{data.berths} beds</li>}
              {data.cabins && <li className={styles.capacitySpecsItem}>{data.cabins} cabins</li>}
              {data.wc && <li className={styles.capacitySpecsItem}>{data.wc} bathrooms</li>}
            </ul>
          </div>
        </ProductSection>

        {!!data.equipmentCategories?.length && (
          <>
            <Divider />

            <ProductSection title="Equipment onboard">
              <div className={styles.equipmentContainer}>
                {data.equipmentCategories.map(cat => (
                  <div key={cat.name} className={styles.equipmentCategory}>
                    <h3 className={styles.equipmentCategoryTitle}>{cat.name}</h3>
                    <ul>
                      {cat.equipment.map(item => (
                        <li key={item.id} className={styles.equipmentItem}>
                          {item.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </ProductSection>
          </>
        )}

        {!!data.extraServices?.length && (
          <>
            <Divider />

            <ProductSection title="Extra Services">
              <ul className={styles.options}>
                {data.extraServices.map(item => (
                  <li key={item.id} className={styles.optionsItem}>
                    <span className="label">{item.label}</span>
                    <span className="price">
                      € {item.amount} {item.priceMeasure}
                    </span>
                  </li>
                ))}
              </ul>
            </ProductSection>
          </>
        )}

        {!!data.extraEquipment?.length && (
          <>
            <Divider />

            <ProductSection title="Extra Options">
              <ul className={styles.options}>
                {data.extraEquipment.map(item => (
                  <li key={item.id} className={styles.optionsItem}>
                    <span className="label">{item.label}</span>
                    <span className="price">
                      € {item.amount} {item.priceMeasure}
                    </span>
                  </li>
                ))}
              </ul>
            </ProductSection>
          </>
        )}

        <Divider />

        <ProductSection title="Check-in & check-out">
          <ul>
            {checkIn && (
              <li>
                <span>Check-in time:</span>
                <span>{checkIn}</span>
              </li>
            )}
            {checkOut && (
              <li>
                <span>Check-out time:</span>
                <span>{checkOut}</span>
              </li>
            )}
            {data.checkInDays && (
              <li>
                <span>Check-in days:</span>
                <span>{data.checkInDays.join(', ')}</span>
              </li>
            )}
            {data.checkOutDays && (
              <li>
                <span>Check-out days:</span>
                <span>{data.checkOutDays.join(', ')}</span>
              </li>
            )}
          </ul>
        </ProductSection>

        <Divider />

        {data.location && (
          <ProductSection title="Location">
            <GoogleMap
              center={{ lat: data.location.latitude, lng: data.location.longitude }}
              style={{ width: '100%', height: '500px' }}
              // config={config}
            >
              <Marker
                title={data.location.name}
                // icon={place}
                position={{
                  lat: data.location.latitude,
                  lng: data.location.longitude,
                }}
              />
            </GoogleMap>
          </ProductSection>
        )}

        <Divider />

        <ProductSection title="Specifications">
          <ul className={styles.specifications}>
            {data.model?.['length'] && <SpecificationItem label="Length" value={data.model['length']} />}
            {data.model?.beam && <SpecificationItem label="Beam" value={data.model.beam} />}
            {data.draught && <SpecificationItem label="Draught" value={data.draught} />}
            {data.sailType?.name && <SpecificationItem label="Main sail type" value={data.sailType.name} />}
            {data.enginePower && <SpecificationItem label="Engine" value={data.enginePower} />}
            {data.fuelTank && <SpecificationItem label="Fuel tank" value={data.fuelTank} />}
            {data.waterTank && <SpecificationItem label="Water tank" value={data.waterTank} />}
          </ul>
        </ProductSection>
      </ProductMain>
      <ProductAside>
        <Sticky>
          {(isSticky: boolean) => (
            <ProductAvailabilityWidget
              type={Product.YACHT}
              from={from}
              to={to}
              guests={guests}
              availableDates={availableDates}
              offer={offer}
              onBook={onBook}
              className={`${styles.availabilityDesktop} ${styles.isSticky}`}
            />
          )}
        </Sticky>
        <ProductAvailabilityWidgetMobile id={data.id} from={from} to={to} availableDates={availableDates} offer={offer} onBook={onBook} />
      </ProductAside>
    </ProductContainer>
  );
};

export default Yacht;
