import PropTypes from 'prop-types';
import UserShape from 'utils/shapes/commons/UserShape';

const MessageShape = PropTypes.shape({
  id: PropTypes.number,
  uuid: PropTypes.string,
  content: PropTypes.string.isRequired,
  conversationId: PropTypes.number,
  sender: UserShape.isRequired,
  status: PropTypes.string.isRequired,
  insertedAt: PropTypes.string.isRequired
});

export default MessageShape;