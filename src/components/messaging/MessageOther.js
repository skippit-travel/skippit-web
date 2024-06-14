import { format } from 'utils/date';
import RefShape from 'utils/shapes/general/RefShape';
import MessageImage from 'components/messaging/MessageImage';
import MessageShape from 'utils/shapes/messaging/MessageShape';
import styles from 'components/messaging/MessageOther.module.css';

const MessageOther = ({ message, sentinel }) => {
  return (
    <div ref={sentinel} className={styles.container}>
      <div className={styles.left}>
        <MessageImage
          name={message.sender.name}
          photo={message.sender.photo}
        />
      </div>
      <div className={styles.right}>
        <span className={styles.timestamp}>{format(new Date(message.insertedAt), 'PPp')}</span>
        <div className={styles.message}>{message.content}</div>
      </div>
    </div>
  );
};

MessageOther.propTypes = {
  message: MessageShape.isRequired,
  sentinel: RefShape,
};

export default MessageOther;
