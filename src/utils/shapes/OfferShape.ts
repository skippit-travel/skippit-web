import PropTypes from 'prop-types';

export type OfferDef = {
  amount: number,
  commission: number,
  vat: number,
  total: number,
};

const OfferShape = PropTypes.shape({
  amount: PropTypes.number.isRequired,
});
export default OfferShape;
