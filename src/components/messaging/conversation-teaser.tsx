import { Ref } from 'react';
import { formatBookDates } from 'utils/date';
import Link from 'next/link';
import BookingDef from 'utils/shapes/booking-def';
import UserDef from 'utils/shapes/commons/user-def';
import MessageImage from 'components/messaging/message-image';
import MessageDef from 'utils/shapes/messaging/message-def';
import Typography from '@mui/material/Typography';
import styles from 'components/messaging/conversation-teaser.module.scss';

type Props = {
  id: number,
  participant: UserDef,
  lastMessage?: MessageDef,
  booking: BookingDef,
  isSelected?: boolean,
  sentinel?: Ref<HTMLDivElement>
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
