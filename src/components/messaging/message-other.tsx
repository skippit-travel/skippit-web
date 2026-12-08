import { format } from 'utils/date';
import MessageDef from 'utils/shapes/messaging/message-def';
import MessageImage from 'components/messaging/message-image';
import styles from 'components/messaging/message-other.module.scss';

type Props = {
  message: MessageDef,
};

const MessageOther = ({ message }: Props) => {
  return (
    <div className={styles.container}>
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

export default MessageOther;
