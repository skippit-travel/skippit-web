import PropTypes from 'prop-types';

const CountryShape = PropTypes.shape({
  id: PropTypes.number,
  code: PropTypes.string.isRequired,
  code2: PropTypes.string,
  name: PropTypes.string.isRequired,
});

const RegionShape = PropTypes.shape({
  id: PropTypes.number,
  name: PropTypes.string.isRequired,
  country: CountryShape.isRequired,
});

const LocationShape = PropTypes.shape({
  id: PropTypes.number,
  name: PropTypes.string.isRequired,
  latitude: PropTypes.number.isRequired,
  longitude: PropTypes.number.isRequired,
  region: RegionShape.isRequired,
});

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

export { CountryShape, RegionShape, LocationShape };
