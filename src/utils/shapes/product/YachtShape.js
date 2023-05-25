import PropTypes from 'prop-types';
import BaseShape from 'utils/shapes/commons/BaseShape';
import ImageShape from 'utils/shapes/general/ImageShape';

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

export const YachtTeaserShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  image: ImageShape.isRequired,
  base: BaseShape,
});

export const YachtShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  model: PropTypes.string,
  modelId: PropTypes.number,

  // Rules
  checkIn: PropTypes.string,
  checkOut: PropTypes.string,
  cancellationPolicy: PropTypes.string,

  // Technical Specifications
  draught: PropTypes.number,
  beam: PropTypes.number,
  length: PropTypes.number,
  engine: PropTypes.string,
  fuelCapacity: PropTypes.number,
  waterCapacity: PropTypes.number,
  mainsailType: PropTypes.string,
  genoaType: PropTypes.string,

  // Capacity Specifications
  berths: PropTypes.number,
  cabins: PropTypes.number,
  bathrooms: PropTypes.number,
  minNumberOfPersons: PropTypes.number,
  maxNumberOfPersons: PropTypes.number,

  // Other
  base: BaseShape,
  images: PropTypes.arrayOf(ImageShape),
  options: PropTypes.arrayOf(OptionItemShape),
  equipmentCategories: PropTypes.arrayOf(EquipmentCategoryShape),
});