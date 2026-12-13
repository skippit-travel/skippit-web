import type * as Api from 'utils/shapes/api-types';
import OptionType from 'utils/vars/commons/option-type';

export type EquipmentDef = Omit<Api.EquipmentResponse, 'equipmentCategory'>;

type EquipmentCategoryDef = {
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

export type YachtTeaserDef = Omit<Api.YachtTeaserResponse, 'type'> & Partial<Pick<Api.YachtTeaserResponse, 'type'>> & { offer?: Api.OfferResponse | null };

export type YachtResultDef = Api.YachtSearchResultResponse;

export type YachtDef = Api.YachtDetailsResponse & {
  extraServices?: OptionItemDef[];
  extraEquipment?: OptionItemDef[];
  equipmentCategories?: EquipmentCategoryDef[];
};
