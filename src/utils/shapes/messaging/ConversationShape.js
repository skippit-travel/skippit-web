import PropTypes from 'prop-types';
import UserShape from 'utils/shapes/commons/UserShape';

const ConversationShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  participant1: UserShape.isRequired,
  participant2: UserShape.isRequired,
  updatedAt: PropTypes.string.isRequired
});

export default ConversationShape;