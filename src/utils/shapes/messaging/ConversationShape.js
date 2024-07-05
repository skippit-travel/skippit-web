import PropTypes from 'prop-types';
import UserShape from 'utils/shapes/commons/UserShape';
import MessageShape from 'utils/shapes/messaging/MessageShape';

const ConversationShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  participant1: UserShape,
  participant2: UserShape,
  lastMessage: MessageShape,
  // booking: BookingShape.isRequired,
  booking: PropTypes.object,
  updatedAt: PropTypes.string,
  participant: UserShape,
});

export default ConversationShape;