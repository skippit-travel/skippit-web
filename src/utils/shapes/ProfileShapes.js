import PropTypes from 'prop-types';
import OfferShape from 'utils/shapes/OfferShape';
import LanguageShape from 'utils/shapes/commons/LanguageShape';
import AreaGroupShape from 'utils/shapes/commons/AreaGroupShape';
import AccountTypeShape from 'utils/shapes/commons/AccountTypeShape';

export const ProfileTeaserShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  types: PropTypes.arrayOf(AccountTypeShape).isRequired,
  offer: PropTypes.shape(OfferShape),
});

export const ProfileShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  bio: PropTypes.string.isRequired,
  requireApproval: PropTypes.bool.isRequired,
  types: PropTypes.arrayOf(AccountTypeShape).isRequired,
  languages: PropTypes.arrayOf(LanguageShape),
  areaGroups: PropTypes.arrayOf(AreaGroupShape),
});
