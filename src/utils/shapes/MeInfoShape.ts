import PropTypes from 'prop-types';

export type MeInfoDef = {
  isOwner?: boolean,
  isBusiness?: boolean,
};

export const MeInfoShape = PropTypes.shape({
  isOwner: PropTypes.bool,
  isBusiness: PropTypes.bool,
});
