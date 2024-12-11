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
  id: number,
  code: string,
  code2?: string,
  name: string,
};

export type RegionDef = {
  id: number,
  name: string,
  country: CountryDef,
};

export type LocationMappingDef = {
  externalLocationId: string,
  source: 'NAUSYS' | 'MMK'
};

export type LocationDef = {
  id: number,
  name: string,
  latitude: number,
  longitude: number,
  region: RegionDef,
  nausysLocationMapping: LocationMappingDef
  isNew?: boolean,
};

export { CountryShape, RegionShape, LocationShape };
