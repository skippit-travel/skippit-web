import useI18n from 'i18n/useI18n';
import PropTypes from 'prop-types';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import styles from 'components/messaging/ScrollToBottom.module.scss';

const ScrollToBottom = ({ show = false, isNew = false, scrollToBottom }) => {
  const { t } = useI18n();
  return (
    <div className={styles.scrollBottom}>
      {
        show && (
          <button onClick={scrollToBottom} className={`${styles.scrollBottomButton} ${isNew ? styles.new : ''}`}>
            {
              isNew && t('ScrollToBottom.new')
            }
            {
              !isNew && <ArrowDownwardIcon className={styles.scrollBottomIcon} />
            }
          </button>
        )
      }
    </div>
  );
};

ScrollToBottom.propTypes = {
  show: PropTypes.bool,
  isNew: PropTypes.bool,
  scrollToBottom: PropTypes.func,
};

export default ScrollToBottom;
