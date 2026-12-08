import { Ref } from 'react';
import useI18n from 'i18n/useI18n';
import { format } from 'utils/date';
import MessageDef from 'utils/shapes/messaging/MessageDef';
import styles from 'components/messaging/MessageMe.module.scss';

type Props = {
  message: MessageDef,
  isLast?: boolean,
  sentinel?: Ref<any>
};

const MessageMe = ({ message, isLast = false, sentinel }: Props) => {
  const { t } = useI18n();
  return (
    <div ref={sentinel} className={styles.container}>
      <span className={styles.timestamp}>{format(new Date(message.insertedAt), 'PPp')}</span>
      <div className={styles.message}>{message.content}</div>
      { isLast && (
        <span className={styles.status}>{t(message.status)}</span>
      )}
    </div>
  );
};

export default MessageMe;
