import PropTypes from 'prop-types';
import Button from 'components/general/button';
import { RemoveIcon } from 'components/general/icon';
import { NumberField } from 'components/general/fields';
import { SelectDay } from 'components/general/inputs';
import styled from 'styled-components';

const AvailabilityItem = styled.div`
  display:flex;
  justify-content:space-between;
`;

const Availability = ({ name, items, setItems, remove }) => (
  <AvailabilityItem>
    <div>
      <NumberField
        name={`${name}.eurocents`}
        label="Price"
        type="currency"
        variant="outlined"
      />
    </div>
    <div>
      <SelectDay
        value={items}
        onDayChange={setItems}
      />
    </div>
    <div>
      <Button type="button" onClick={remove}>
        <RemoveIcon viewBox="0 0 40 40">
          <path d="M 10,10 L 30,30 M 30,10 L 10,30" />
        </RemoveIcon>
      </Button>
    </div>
  </AvailabilityItem>
);

Availability.propTypes = {
  name: PropTypes.string.isRequired,
  items: PropTypes.array.isRequired,
  setItems: PropTypes.func.isRequired,
  remove: PropTypes.func.isRequired,
};

export default Availability;
