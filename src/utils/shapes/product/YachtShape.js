import PropTypes from 'prop-types';
import DayOfWeek from 'utils/vars/commons/DayOfWeek';
import OptionType from 'utils/vars/commons/OptionType';
import ImageShape from 'utils/shapes/general/ImageShape';
import CharterBaseShape from 'utils/shapes/commons/CharterBaseShape';

const EquipmentShape = PropTypes.shape({
  id: PropTypes.number,
  name: PropTypes.string.isRequired,
  // equipmentCategory: EquipmentCategoryShape,
});

const EquipmentCategoryShape = PropTypes.shape({
  id: PropTypes.number,
  name: PropTypes.string.isRequired,
  equipment: PropTypes.arrayOf(EquipmentShape),
});

const OptionItemShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  type: PropTypes.oneOf(Object.values(OptionType)).isRequired,
  label: PropTypes.string.isRequired,
  amount: PropTypes.string.isRequired,
  priceMeasure: PropTypes.string.isRequired,
  obligatory: PropTypes.bool,
});

export const YachtModelShape = PropTypes.shape({
  name: PropTypes.string.isRequired,
  beam: PropTypes.number, // aka width
  length: PropTypes.number, // aka loa(length overall)
  draught: PropTypes.number, // aka draft
  fuelTank: PropTypes.number,
  waterTank: PropTypes.number,
  wc: PropTypes.number,
  cabins: PropTypes.number,
  displacement: PropTypes.number,
});

export const SailTypeShape = PropTypes.shape({
  id: PropTypes.number,
  name: PropTypes.string.isRequired,
});

export const CharterCompanyShape = PropTypes.shape({
  id: PropTypes.number,
  name: PropTypes.string.isRequired,
  companyName: PropTypes.string,
  address: PropTypes.string,
  city: PropTypes.string,
  zip: PropTypes.string,
  phone: PropTypes.string,
  fax: PropTypes.string,
  mobile: PropTypes.string,
  vatcode: PropTypes.string,
  web: PropTypes.string,
  email: PropTypes.string,
  pac: PropTypes.bool,
});

export const SteeringTypeShape = PropTypes.shape({
  id: PropTypes.number,
  name: PropTypes.string.isRequired,
});

export const YachtTeaserShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  type: PropTypes.string,
  name: PropTypes.string.isRequired,
  image: ImageShape.isRequired,
  base: CharterBaseShape,
});

export const YachtShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  type: PropTypes.string,
  name: PropTypes.string.isRequired,

  draught: PropTypes.number,
  enginePower: PropTypes.number,
  fuelTank: PropTypes.number,
  waterTank: PropTypes.number,

  wc: PropTypes.number,
  cabins: PropTypes.number,
  berths: PropTypes.number,
  maxPersons: PropTypes.number,

  checkInTime: PropTypes.string,
  checkOutTime: PropTypes.string,
  checkInDays: PropTypes.arrayOf(PropTypes.oneOf(Object.values(DayOfWeek))),
  checkOutDays: PropTypes.arrayOf(PropTypes.oneOf(Object.values(DayOfWeek))),

  model: YachtModelShape,
  base: CharterBaseShape,
  sailType: SailTypeShape,
  steeringType: SteeringTypeShape,
  charterCompany: CharterCompanyShape,
  equipment: PropTypes.arrayOf(EquipmentShape),

  images: PropTypes.arrayOf(ImageShape),
  extraServices: PropTypes.arrayOf(OptionItemShape),
  extraEquipment: PropTypes.arrayOf(OptionItemShape),
  equipmentCategories: PropTypes.arrayOf(EquipmentCategoryShape),
});
