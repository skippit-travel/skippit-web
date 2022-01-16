import PropTypes from 'prop-types';
import AvailabilityItem from 'components/business/profile/availability/AvailabilityItem';

const Availability = ({ name, items, disabledDays, setItems, remove }) => (
  <AvailabilityItem
    name={name}
    items={items}
    disabledDays={disabledDays}
    onDayChange={setItems}
    onRemove={remove}
  />
);

Availability.propTypes = {
  name: PropTypes.string.isRequired,
  items: PropTypes.array.isRequired,
  setItems: PropTypes.func.isRequired,
  remove: PropTypes.func.isRequired,
};

export default Availability;
