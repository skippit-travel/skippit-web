import PropTypes from 'prop-types';

const RatingShape = PropTypes.shape({
  score: PropTypes.number.isRequired,
  totalReviews: PropTypes.number.isRequired,
});

export default RatingShape;
