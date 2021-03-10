import PropTypes from 'prop-types';
import LicenceShape from 'utils/shapes/commons/LicenceShape';

const QualificationShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  licence: LicenceShape,
  other: PropTypes.string,
});

export default QualificationShape;
