import type TranslationDef from 'utils/shapes/general/translation-def';

export type CountryDef = {
  id: number;
  status: string;
  code: string;
  code2?: string;
  iso?: string;
  name: string;
  nameTranslations?: TranslationDef;
};

export type RegionDef = {
  id: number;
  status: string;
  name: string;
  code?: string;
  label?: string;
  country: CountryDef;
  nameTranslations?: TranslationDef;
};

export type LocationMappingDef = {
  externalLocationId: string;
  source: 'NAUSYS' | 'MMK';
};

export type LocationDef = {
  id: number;
  status: string;
  code?: string;
  name: string;
  latitude: number;
  longitude: number;
  region: RegionDef;
  nausysLocationMapping: LocationMappingDef;
  nameTranslations?: TranslationDef;
};

export type NssLocationDef = {
  nausysId: number;
  name: string;
};
