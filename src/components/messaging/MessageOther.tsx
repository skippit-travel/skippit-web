import { Ref } from 'react';
import { format } from 'utils/date';
import MessageDef from 'utils/shapes/messaging/MessageDef';
import MessageImage from 'components/messaging/MessageImage';
import styles from 'components/messaging/MessageOther.module.scss';

type Props = {
  message: MessageDef,
  sentinel?: Ref<any>
};

const MessageOther = ({ message, sentinel }: Props) => {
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

export default MessageOther;
