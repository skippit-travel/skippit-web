import PropTypes from 'prop-types';
import ImageShape from 'utils/shapes/general/ImageShape';

const UserShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  name: PropTypes.string,
  photo: ImageShape,
});

export default UserShape;
