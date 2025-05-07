import PropTypes from 'prop-types';
import Product from 'utils/vars/Product';
import Status from 'utils/vars/commons/Status';
import DayOfWeek from 'utils/vars/commons/DayOfWeek';
import OptionType from 'utils/vars/commons/OptionType';
import { LocationDef } from 'utils/shapes/commons/LocationShapes';
import ImageShape, { ImageDef } from 'utils/shapes/general/ImageShape';
import CharterBaseDef, { CharterBaseShape } from 'utils/shapes/commons/CharterBaseShape';
import { OfferDef } from '../OfferShape';

const EquipmentShape = PropTypes.shape({
  id: PropTypes.number,
  name: PropTypes.string.isRequired,
  // equipmentCategory: EquipmentCategoryShape,
});

export type EquipmentDef = {
  id?: number;
  name?: string;
};

const EquipmentCategoryShape = PropTypes.shape({
  id: PropTypes.number,
  name: PropTypes.string.isRequired,
  equipment: PropTypes.arrayOf(EquipmentShape),
});

type EquipmentCategoryDef = {
  id?: number;
  name: string;
  equipment: EquipmentDef[];
};

const OptionItemShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  type: PropTypes.oneOf(Object.values(OptionType)).isRequired,
  label: PropTypes.string.isRequired,
  amount: PropTypes.string.isRequired,
  priceMeasure: PropTypes.string.isRequired,
  obligatory: PropTypes.bool,
});

type OptionItemDef = {
  id: number;
  type: OptionType;
  label: string;
  amount: string;
  priceMeasure: string;
  obligatory?: boolean;
};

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

export type YachtModelDef = {
  name: string;
  beam?: number;
  length?: number;
  draught?: number;
  fuelTank?: number;
  waterTank?: number;
  wc?: number;
  cabins?: number;
  displacement?: number;
};

export const SailTypeShape = PropTypes.shape({
  id: PropTypes.number,
  name: PropTypes.string.isRequired,
});

export type SailTypeDef = {
  id: number;
  name: string;
};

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

export type CharterCompanyDef = {
  id: number;
  name: string;
  companyName?: string;
  address?: string;
  city?: string;
  zip?: string;
  phone?: string;
  fax?: string;
  mobile?: string;
  vatcode?: string;
  web?: string;
  email?: string;
  pac?: boolean;
};

export const SteeringTypeShape = PropTypes.shape({
  id: PropTypes.number,
  name: PropTypes.string.isRequired,
});

export type YachtTeaserDef = {
  id: number;
  status?: Status;
  type: Product;
  name: string;
  image: ImageDef;
  insertedAt?: string;
  offer?: OfferDef | null;
};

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

export type YachtDef = {
  id: number;
  type: Product;
  name: string;

  location: LocationDef;

  draught?: number;
  enginePower?: number;
  fuelTank?: number;
  waterTank?: number;

  wc?: number;
  cabins?: number;
  berths?: number;
  maxPersons?: number;

  checkInTime?: string;
  checkOutTime?: string;
  checkInDays?: DayOfWeek[];
  checkOutDays?: DayOfWeek[];

  model?: YachtModelDef;
  base?: CharterBaseDef;
  sailType?: SailTypeDef;
  charterCompany?: CharterCompanyDef;
  equipment?: EquipmentDef[];

  images?: ImageDef[];
  extraServices?: OptionItemDef[];
  extraEquipment?: OptionItemDef[];
  equipmentCategories?: EquipmentCategoryDef[];
};
