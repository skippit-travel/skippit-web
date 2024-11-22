import PropTypes from 'prop-types';
import LicenceType from 'utils/vars/commons/LicenceType';
import OfferShape from 'utils/shapes/OfferShape';
import ImageShape from 'utils/shapes/general/ImageShape';
import RatingShape from 'utils/shapes/general/RatingShape';
import LanguageShape from 'utils/shapes/commons/LanguageShape';
import AreaGroupShape from 'utils/shapes/commons/AreaGroupShape';
import AccountTypeShape from 'utils/shapes/commons/AccountTypeShape';
import QualificationShape from 'utils/shapes/commons/QualificationShape';

export const ProfileTeaserShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  type: PropTypes.string,
  name: PropTypes.string.isRequired,
  types: PropTypes.arrayOf(AccountTypeShape).isRequired,
  profilePhoto: ImageShape,
  rating: RatingShape,
  offer: OfferShape,
});

export const ProfileShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  type: PropTypes.string,
  insertedAt: PropTypes.string,
  name: PropTypes.string.isRequired,
  bio: PropTypes.string.isRequired,
  galleryPhotos: PropTypes.arrayOf(ImageShape),
  requireApproval: PropTypes.bool.isRequired,
  types: PropTypes.arrayOf(AccountTypeShape).isRequired,
  languages: PropTypes.arrayOf(LanguageShape),
  areaGroups: PropTypes.arrayOf(AreaGroupShape),
  licenceTypes: PropTypes.arrayOf(PropTypes.oneOf(Object.values(LicenceType))),
  qualifications: PropTypes.arrayOf(QualificationShape),
  idPhotos: PropTypes.arrayOf(ImageShape),
});
