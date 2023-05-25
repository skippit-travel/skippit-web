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

export { CountryShape, RegionShape, LocationShape };
