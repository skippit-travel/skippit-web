import useI18n from 'i18n/useI18n';
import PropTypes from 'prop-types';
import { format } from 'utils/date';
import RefShape from 'utils/shapes/general/RefShape';
import MessageShape from 'utils/shapes/messaging/MessageShape';
import styles from 'components/messaging/MessageMe.module.css';

const MessageMe = ({ message, isLast = false, sentinel }) => {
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

MessageMe.propTypes = {
  message: MessageShape.isRequired,
  isLast: PropTypes.bool,
  sentinel: RefShape
};

export default MessageMe;
