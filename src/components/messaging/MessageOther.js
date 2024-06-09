import { format } from 'utils/date';
import Image from 'next/image';
import MessageShape from 'utils/shapes/messaging/MessageShape';
import styles from 'components/messaging/MessageOther.module.css';

const MessageOther = ({ message }) => {
  return (
    <div key={message.id ?? message.uuid} className={styles.container}>
      <div className={styles.left}>
        <div className={styles.sender}>
          {
            message.sender.photo && (
              <Image
                width={38}
                height={38}
                src={message.sender.photo.thumbnail}
                alt={message.sender.name}
                className={styles.img}
              />
            )
          }
          {
            !message.sender.photo && (
              <div className={styles.anonymous}>
                {message.sender.name.slice(0, 1)}
              </div>
            )
          }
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
