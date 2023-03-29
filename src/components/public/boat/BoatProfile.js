import { BoatShape } from 'utils/shapes/BoatShape';
import Divider from 'components/general/Divider';
import Gallery from 'components/general/photo/Gallery';
import Typography from 'components/general/typography/Typography';
import styled from 'styled-components';

const BoatProfileSC = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.medium};
`;

const NameSpecsSC = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.xsmall};
`

const NameSC = styled(Typography)`
  && {
    font-size: ${props => props.theme.font.size.xxlarge};
  }
`;

const SectionTitleSC = styled.h3`
  font-weight: 500;
`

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
  grid-template-columns: repeat(auto-fill,minmax(220px, 1fr));
  .item {
    display: flex;
    flex-direction: column;
    gap: ${props => props.theme.space.xsmall};
    padding: ${props => props.theme.space.xsmall};
    box-shadow: 0 0 2px 0 rgba(0,0,0,0.2);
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

const EquipmentCategoryTitleSC = styled.h4`

`;
const EquipmentCategorySC = styled.ul`
  
`;
const EquipmentItemSC = styled.li`

`;

const OptionsSC = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.xsmall};
`
const OptionsItemSC = styled.li`
  display: flex;
  justify-content: space-between;
  padding: ${props => props.theme.space.xsmall};
  box-shadow: 0 0 2px 0 rgba(0,0,0,0.2);
  border-radius: 4px;
  
  .price {
    color: ${props => props.theme.palette.primary.light};
  }
`

const BoatProfile = ({ data }) => (
  <BoatProfileSC>
    <Gallery images={data.images} />
    <NameSpecsSC>
      <NameSC variant="h1">{data.name}</NameSC>
      <CapacitySpecsSC>
        <li>{data.specifications.maxNumberOfPersons} people</li>
        <li>{data.specifications.berths} beds</li>
        <li>{data.specifications.cabins} cabins</li>
        <li>{data.specifications.bathrooms} bathrooms</li>
      </CapacitySpecsSC>
    </NameSpecsSC>

    <Divider />

    <SectionTitleSC>Specifications</SectionTitleSC>
    <SpecificationsSC>
      <li className="item">
        <h4 className="label">Length</h4>
        <span className="value">{data.specifications['length']}</span>
      </li>
      <li className="item">
        <h4 className="label">Beam</h4>
        <span className="value">{data.specifications.beam}</span>
      </li>
      <li className="item">
        <h4 className="label">Draught</h4>
        <span className="value">{data.specifications.draught}</span>
      </li>
      <li className="item">
        <h4 className="label">Main sail type</h4>
        <span className="value">{data.specifications.mainsailType}</span>
      </li>
      <li className="item">
        <h4 className="label">Engine</h4>
        <span className="value">{data.specifications.engine}</span>
      </li>
      <li className="item">
        <h4 className="label">Fuel tank</h4>
        <span className="value">{data.specifications.fuelCapacity}</span>
      </li>
      <li className="item">
        <h4 className="label">Water tank</h4>
        <span className="value">{data.specifications.waterCapacity}</span>
      </li>
    </SpecificationsSC>

    <Divider />

    <SectionTitleSC>Equipment onboard</SectionTitleSC>
    {
      data.equipmentCategories.map(cat => (
        <div key={cat.id}>
          <EquipmentCategoryTitleSC>{cat.label}</EquipmentCategoryTitleSC>
          <EquipmentCategorySC>
            {
              cat.items.map(item => (
                <EquipmentItemSC key={item.id}>{item.label}</EquipmentItemSC>
              ))
            }
          </EquipmentCategorySC>
        </div>
      ))
    }

    <Divider />

    <SectionTitleSC>Extra Options</SectionTitleSC>
    <OptionsSC>
      {
        data.options.map(item => (
          <OptionsItemSC key={item.id}>
            <span className="label">{item.label}</span>
            <span className="price">€ {item.eurocents / 100} {item.priceUnit}</span>
          </OptionsItemSC>
        ))
      }
    </OptionsSC>
  </BoatProfileSC>
);

BoatProfile.propTypes = {
  data: BoatShape,
}

export default BoatProfile;