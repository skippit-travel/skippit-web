import PropTypes from 'prop-types';
import UserShape from 'utils/shapes/commons/UserShape';
import ConversationShape from 'utils/shapes/messaging/ConversationShape';

const BookingShape = PropTypes.shape({
  user: UserShape,
  bookStatus: PropTypes.string,
  paymentStatus: PropTypes.string,
  insertedAt: PropTypes.string,
  crew: PropTypes.object,
  eurocents: PropTypes.number,
  commission: PropTypes.number,
  vat: PropTypes.number,
  total: PropTypes.number,
  from: PropTypes.string,
  to: PropTypes.string,
  guests: PropTypes.number,
  conversation: ConversationShape,
});

export default BookingShape;
