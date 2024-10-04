import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { format } from 'utils/date';
import OfferShape from 'utils/shapes/OfferShape';
import { YachtShape } from 'utils/shapes/product/YachtShape';
import { PinIcon } from 'components/general/icons';
import Sticky from 'components/general/Sticky';
import Divider from 'components/general/Divider';
import Map from 'components/general/map/Map';
import Marker from 'components/general/map/Marker';
import Gallery from 'components/general/photo/Gallery';
import Typography from 'components/general/typography/Typography';
import ProductMain from 'components/public/product/ProductMain';
import ProductAside from 'components/public/product/ProductAside';
import ProductSection from 'components/public/product/ProductSection';
import ProductContainer from 'components/public/product/ProductContainer';
import SpecificationItem from 'components/public/product/yacht/SpecificationItem';
import BusinessProfileCheckAvailability from 'components/public/product/crew/BusinessProfileCheckAvailability';
import BusinessProfileCheckAvailabilityMobile from 'components/public/product/crew/BusinessProfileCheckAvailabilityMobile';
import styled from 'styled-components';

const NameSpecsSC = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.xxxsmall};
`;
const NameSC = styled(Typography)`
  && {
    font-size: ${props => props.theme.font.size.xxlarge};
  }
`;
const LocationSC = styled(Typography)`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.space.xxxsmall};
  color: ${props => props.theme.palette.primary.light};
  font-size: ${props => props.theme.font.size.small};
`;
const CapacitySpecsSC = styled.ul`
  display: flex;
  gap: ${props => props.theme.space.xxxsmall};
  color: ${props => props.theme.palette.primary.light};
  li:not(:first-child) {
    list-style: disc;
    margin-left: ${props => props.theme.space.small};
  }
`;
const SpecificationsSC = styled.ul`
  display: grid;
  grid-gap: ${props => props.theme.space.medium};
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  .item {
    display: flex;
    flex-direction: column;
    gap: ${props => props.theme.space.xsmall};
    padding: ${props => props.theme.space.xsmall};
    box-shadow: 0 0 2px 0 rgba(0, 0, 0, 0.2);
    border-radius: 4px;
  }
  .label {
    //display: block;
    // font-size: ${props => props.theme.font.size.medium}
    font-weight: 500;
  }
  .value {
    display: block;
    color: ${props => props.theme.palette.primary.light};
    font-size: ${props => props.theme.font.size.small};
  }
`;
const CheckAvailabilityDesktopSC = styled(BusinessProfileCheckAvailability)`
  ${({ isSticky }) =>
    isSticky &&
    `
    position: fixed;
    top: ${props => props.theme.space.medium};
  `}
`;
const EquipmentContainerSC = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${props => props.theme.space.small};
`;
const EquipmentCategorySC = styled.div`
  width: 250px;
  //flex: 1 1 0;
`;
const EquipmentCategoryTitleSC = styled.h3`
  font-weight: 500;
  font-size: ${props => props.theme.font.size.medium};
  margin-bottom: ${props => props.theme.space.xsmall};
`;
const EquipmentItemSC = styled.li`
  margin-top: ${props => props.theme.space.xxsmall};
  font-size: ${props => props.theme.font.size.small};
`;
const OptionsSC = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.xsmall};
`;
const OptionsItemSC = styled.li`
  display: flex;
  justify-content: space-between;
  padding: ${props => props.theme.space.xsmall};
  box-shadow: 0 0 2px 0 rgba(0, 0, 0, 0.2);
  border-radius: 4px;

  .price {
    color: ${props => props.theme.palette.primary.light};
  }
`;

const Yacht = ({ data, from, to, availableDates, offer, onBook }) => {
  const { t } = useI18n();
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
          <NameSpecsSC>
            <NameSC variant="h1">{data.name}</NameSC>
            {data.location && (
              <LocationSC variant="span">
                <PinIcon fontSize="small" />
                {data.location.name}
              </LocationSC>
            )}
            <CapacitySpecsSC>
              {data.maxPersons && <li>{data.maxPersons} people</li>}
              {data.berths && <li>{data.berths} beds</li>}
              {data.cabins && <li>{data.cabins} cabins</li>}
              {data.wc && <li>{data.wc} bathrooms</li>}
            </CapacitySpecsSC>
          </NameSpecsSC>
        </ProductSection>

        {!!data.equipmentCategories?.length && (
          <>
            <Divider />

            <ProductSection title="Equipment onboard">
              <EquipmentContainerSC>
                {data.equipmentCategories.map(cat => (
                  <EquipmentCategorySC key={cat.name}>
                    <EquipmentCategoryTitleSC>{cat.name}</EquipmentCategoryTitleSC>
                    <ul>
                      {cat.equipment.map(item => (
                        <EquipmentItemSC key={item.id}>{item.name}</EquipmentItemSC>
                      ))}
                    </ul>
                  </EquipmentCategorySC>
                ))}
              </EquipmentContainerSC>
            </ProductSection>
          </>
        )}

        {!!data.extraServices?.length && (
          <>
            <Divider />

            <ProductSection title="Extra Services">
              <OptionsSC>
                {data.extraServices.map(item => (
                  <OptionsItemSC key={item.id}>
                    <span className="label">{item.label}</span>
                    <span className="price">
                      € {item.amount} {item.priceMeasure}
                    </span>
                  </OptionsItemSC>
                ))}
              </OptionsSC>
            </ProductSection>
          </>
        )}

        {!!data.extraEquipment?.length && (
          <>
            <Divider />

            <ProductSection title="Extra Options">
              <OptionsSC>
                {data.extraEquipment.map(item => (
                  <OptionsItemSC key={item.id}>
                    <span className="label">{item.label}</span>
                    <span className="price">
                      € {item.amount} {item.priceMeasure}
                    </span>
                  </OptionsItemSC>
                ))}
              </OptionsSC>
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
            <Map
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
            </Map>
          </ProductSection>
        )}

        <Divider />

        <ProductSection title="Specifications">
          <SpecificationsSC>
            {data.model?.['length'] && <SpecificationItem label="Length" value={data.model['length']} />}
            {data.model?.beam && <SpecificationItem label="Beam" value={data.model.beam} />}
            {data.draught && <SpecificationItem label="Draught" value={data.draught} />}
            {data.sailType?.name && <SpecificationItem label="Main sail type" value={data.sailType.name} />}
            {data.enginePower && <SpecificationItem label="Engine" value={data.enginePower} />}
            {data.fuelTank && <SpecificationItem label="Fuel tank" value={data.fuelTank} />}
            {data.waterTank && <SpecificationItem label="Water tank" value={data.waterTank} />}
          </SpecificationsSC>
        </ProductSection>
      </ProductMain>
      <ProductAside>
        <Sticky>
          {isSticky => (
            <CheckAvailabilityDesktopSC
              isSticky={true}
              id={data.id}
              from={from}
              to={to}
              availableDates={availableDates}
              offer={offer}
              requireApproval={true}
              onBook={onBook}
            />
          )}
        </Sticky>
        <BusinessProfileCheckAvailabilityMobile
          id={data.id}
          from={from}
          to={to}
          availableDates={availableDates}
          offer={offer}
          requireApproval={true}
          onBook={onBook}
        />
      </ProductAside>
    </ProductContainer>
  );
};

Yacht.propTypes = {
  data: YachtShape,
  from: PropTypes.string,
  to: PropTypes.string,
  availableDates: PropTypes.arrayOf(PropTypes.instanceOf(Date)).isRequired,
  offer: OfferShape,
  onBook: PropTypes.func.isRequired,
};

export default Yacht;
