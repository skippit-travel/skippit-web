export type CountryDef = {
  id: number;
  status: string;
  code: string;
  code2?: string;
  name: string;
};

export type RegionDef = {
  id: number;
  status: string;
  name: string;
  label?: string;
  country: CountryDef;
};

export type LocationMappingDef = {
  externalLocationId: string;
  source: 'NAUSYS' | 'MMK';
};

export type LocationDef = {
  id: number;
  status: string;
  name: string;
  latitude: number;
  longitude: number;
  region: RegionDef;
  nausysLocationMapping: LocationMappingDef;
};

export type NssLocationDef = {
  nausysId: number;
  name: string;
};
