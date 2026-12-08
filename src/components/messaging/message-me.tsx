import useI18n from 'i18n/use-i18n';
import { format } from 'utils/date';
import MessageDef from 'utils/shapes/messaging/message-def';
import styles from 'components/messaging/message-me.module.scss';

type Props = {
  message: MessageDef,
  isLast?: boolean,
};

const MessageMe = ({ message, isLast = false }: Props) => {
  const { t } = useI18n();
  return (
    <div className={styles.container}>
      <span className={styles.timestamp}>{format(new Date(message.insertedAt), 'PPp')}</span>
      <div className={styles.message}>{message.content}</div>
      { isLast && (
        <span className={styles.status}>{t(message.status)}</span>
      )}
    </div>
  );
};

export default MessageMe;
