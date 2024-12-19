import { Ref } from 'react';
import { formatBookDates } from 'utils/date';
import Link from 'components/general/link/Link';
import BookingDef from 'utils/shapes/BookingDef';
import UserDef from 'utils/shapes/commons/UserDef';
import MessageImage from 'components/messaging/MessageImage';
import MessageDef from 'utils/shapes/messaging/MessageDef';
import Typography from 'components/general/typography/Typography';
import styles from 'components/messaging/ConversationTeaser.module.css';

type Props = {
  id: number,
  participant: UserDef,
  lastMessage: MessageDef,
  booking: BookingDef,
  isSelected?: boolean,
  sentinel?: Ref<any>
};

const ConversationTeaser = ({ id, participant, lastMessage, booking, isSelected = false, sentinel }: Props) => (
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
            <Typography variant="body2" component="span" className={styles.timestamp}>{lastMessage?.timestamp}</Typography>
          </div>
          <Typography variant="body1" className={styles.message}>{lastMessage?.content}</Typography>
          <Typography variant="body2" component="span" className={styles.dates}>{formatBookDates(booking.from, booking.to)}</Typography>
        </div>
      </div>
    </Link>
  </div>
);

export default ConversationTeaser;
