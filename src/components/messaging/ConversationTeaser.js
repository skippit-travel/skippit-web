import PropTypes from 'prop-types';
import { formatBookDates } from 'utils/date';
import Link from 'components/general/link/Link';
import RefShape from 'utils/shapes/general/RefShape';
import BookingShape from 'utils/shapes/BookingShape';
import UserShape from 'utils/shapes/commons/UserShape';
import MessageImage from 'components/messaging/MessageImage';
import MessageShape from 'utils/shapes/messaging/MessageShape';
import Typography from 'components/general/typography/Typography';
import styles from 'components/messaging/ConversationTeaser.module.css';

const ConversationTeaser = ({ id, participant, lastMessage, booking, isSelected = false, sentinel }) => (
  <div ref={sentinel} className={`${styles.teaser} ${isSelected ? styles.selected : undefined}`}>
    <Link href={{ query: { id }}} className={styles.link}>
      <div className={styles.container}>
        <div className={styles.left}>
          <MessageImage
            name={participant.name}
            photo={participant.photo}
          />
        </div>
        <div className={styles.right}>
          <div className={styles.header}>
            <Typography variant="h4">{participant.name}</Typography>
            <Typography variant="span" className={styles.timestamp}>{lastMessage?.timestamp}</Typography>
          </div>
          <Typography variant="p" className={styles.message}>{lastMessage?.content}</Typography>
          <Typography variant="span" className={styles.dates}>{formatBookDates(booking.from, booking.to)}</Typography>
        </div>
      </div>
    </Link>
  </div>
);

ConversationTeaser.propTypes = {
  id: PropTypes.number.isRequired,
  participant: UserShape.isRequired,
  lastMessage: MessageShape,
  booking: BookingShape.isRequired,
  isSelected: PropTypes.bool,
  sentinel: RefShape
};

export default ConversationTeaser;
