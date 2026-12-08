import useI18n from 'i18n/use-i18n';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import styles from 'components/messaging/scroll-to-bottom.module.scss';

type Props = { show?: boolean; isNew?: boolean; scrollToBottom: () => void };

const ScrollToBottom = ({ show = false, isNew = false, scrollToBottom }: Props) => {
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


export default ScrollToBottom;
