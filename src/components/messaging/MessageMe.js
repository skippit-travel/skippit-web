import useI18n from 'i18n/useI18n';
import PropTypes from 'prop-types';
import { format } from 'utils/date';
import MessageShape from 'utils/shapes/messaging/MessageShape';
import styles from 'components/messaging/MessageMe.module.css';

const MessageMe = ({ message, isLast = false }) => {
  const { t } = useI18n();
  return (
    <div key={message.id ?? message.uuid} className={styles.container}>
      <span className={styles.timestamp}>{format(new Date(message.insertedAt), 'PPp')}</span>
      <div className={styles.message}>{message.content}</div>
      { isLast && (
        <span className={styles.status}>{t(message.status)}</span>
      )}
    </div>
  );
};

MessageMe.propTypes = {
  message: MessageShape.isRequired,
  isLast: PropTypes.bool,
};

export default MessageMe;
