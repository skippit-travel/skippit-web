import { format } from 'utils/date';
import Image from 'next/image';
import MessageShape from 'utils/shapes/messaging/MessageShape';
import styles from 'components/messaging/MessageOther.module.css';

const userPlaceholder = '/img/user-placeholder.png';

const MessageOther = ({ message }) => {
  return (
    <div key={message.id ?? message.uuid} className={styles.container}>
      <div className={styles.left}>
        <div className={styles.sender}>
          <Image
            width={38}
            height={38}
            src={message.sender.photo?.thumbnail ?? userPlaceholder}
            alt={message.sender.name}
            className={styles.img}
          />
        </div>
      </div>
      <div className={styles.right}>
        <span className={styles.timestamp}>{format(new Date(message.insertedAt), 'PPp')}</span>
        <div className={styles.message}>{message.content}</div>
      </div>
    </div>
  );
}

MessageOther.propTypes = {
  message: MessageShape.isRequired,
};

export default MessageOther;
