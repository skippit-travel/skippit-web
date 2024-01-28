import PropTypes from 'prop-types';
import ImageShape from 'utils/shapes/general/ImageShape';

const CompanyShape = PropTypes.shape({
  id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  status: PropTypes.string,
  registeredName: PropTypes.string.isRequired,
  brandName: PropTypes.string.isRequired,
  country: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
    name: PropTypes.string,
  }),
  state: PropTypes.string,
  city: PropTypes.string.isRequired,
  zip: PropTypes.string.isRequired,
  address: PropTypes.string.isRequired,
  address2: PropTypes.string,
  phone: PropTypes.shape({
    dialCode: PropTypes.string,
    rawValue: PropTypes.string,
    value: PropTypes.string,
  }).isRequired,
  email: PropTypes.string.isRequired,
  website: PropTypes.string,
  vatCode: PropTypes.string.isRequired,
  vatNumber: PropTypes.string.isRequired,
  directorName: PropTypes.string.isRequired,
  logo: ImageShape,
});

export default CompanyShape;
