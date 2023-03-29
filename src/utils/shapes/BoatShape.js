import PropTypes from 'prop-types';
import ImageShape from 'utils/shapes/general/ImageShape';

const SpecificationsShape =  PropTypes.shape({
  draught: PropTypes.number,
  beam: PropTypes.number,
  length: PropTypes.number,
  engine: PropTypes.string,
  waterCapacity: PropTypes.number,
  fuelCapacity: PropTypes.number,
  mainsailType: PropTypes.string,
  genoaType: PropTypes.string,
  berths: PropTypes.number,
  cabins: PropTypes.number,
  bathrooms: PropTypes.number,
  minNumberOfPersons: PropTypes.number,
  maxNumberOfPersons: PropTypes.number
});

const EquipmentItemShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  code: PropTypes.string,
  label: PropTypes.string
});

const EquipmentCategoryShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  code: PropTypes.string,
  label: PropTypes.string,
  items: PropTypes.arrayOf(EquipmentItemShape)
});

const OptionItemShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  code: PropTypes.string,
  label: PropTypes.string,
  eurocents: PropTypes.number,
  priceUnit: PropTypes.string
});

export const BoatShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  images: PropTypes.arrayOf(ImageShape),
  specifications: PropTypes.arrayOf(SpecificationsShape),
  equipmentCategories: PropTypes.arrayOf(EquipmentCategoryShape),
  options: PropTypes.arrayOf(OptionItemShape)
});