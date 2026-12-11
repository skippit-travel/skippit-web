import type * as Api from 'utils/shapes/api-types';

export type CountryDef = Api.AdminCountryResponse;

export type RegionDef = Api.AdminRegionResponse;

export type LocationMappingDef = Omit<Api.LocationMappingDto, 'externalLocationId'> & { externalLocationId: number | '' };

export type LocationDef = Omit<Api.AdminLocationResponse, 'nausysLocationMapping'> & { nausysLocationMapping?: LocationMappingDef };

export type NssLocationDef = Api.AdminNausysLocationDto;
