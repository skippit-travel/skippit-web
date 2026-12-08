import Product from 'utils/vars/Product';
import Status from 'utils/vars/commons/Status';
import DayOfWeek from 'utils/vars/commons/DayOfWeek';
import OptionType from 'utils/vars/commons/OptionType';
import { LocationDef } from 'utils/shapes/commons/LocationShapes';
import { ImageDef } from 'utils/shapes/general/ImageShape';
import CharterBaseDef from 'utils/shapes/commons/CharterBaseShape';
import { OfferDef } from 'utils/shapes/OfferShape';

export type EquipmentDef = {
  id?: number;
  name?: string;
};

type EquipmentCategoryDef = {
  id?: number;
  name: string;
  equipment: EquipmentDef[];
};

type OptionItemDef = {
  id: number;
  type: OptionType;
  label: string;
  amount: string;
  priceMeasure: string;
  obligatory?: boolean;
};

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

export type SailTypeDef = {
  id: number;
  name: string;
};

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

export type YachtTeaserDef = {
  id: number;
  status?: Status;
  type: Product;
  name: string;
  image: ImageDef;
  insertedAt?: string;
  offer?: OfferDef | null;
};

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
