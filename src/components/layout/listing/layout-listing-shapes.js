import PropTypes from 'prop-types';

export const ListingStepShape = PropTypes.shape({
  order: PropTypes.number.isRequired,
  label: PropTypes.string.isRequired,
  path: PropTypes.string.isRequired,
  back: PropTypes.string,
  next: PropTypes.string,
});
