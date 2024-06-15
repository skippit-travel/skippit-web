import PropTypes from 'prop-types';
import ImageShape from 'utils/shapes/general/ImageShape';
import LicenceType from 'utils/vars/commons/LicenceType';
import LanguageShape from 'utils/shapes/commons/LanguageShape';
import AreaGroupShape from 'utils/shapes/commons/AreaGroupShape';
import AccountTypeShape from 'utils/shapes/commons/AccountTypeShape';
import QualificationShape from 'utils/shapes/commons/QualificationShape';

const SkipperShape = PropTypes.shape({
  id: PropTypes.number,
  name: PropTypes.string,
  bio: PropTypes.string,
  galleryPhotos: PropTypes.arrayOf(ImageShape),
  types: PropTypes.arrayOf(AccountTypeShape),
  languages: PropTypes.arrayOf(LanguageShape),
  areaGroups: PropTypes.arrayOf(AreaGroupShape),
  licenceTypes: PropTypes.arrayOf(PropTypes.oneOf(Object.values(LicenceType))),
  qualifications: PropTypes.arrayOf(QualificationShape),
  insertedAt: PropTypes.string,
});

export default SkipperShape;
