import { useIsLoading } from 'components/general/loading/loading-store';
import styles from 'components/general/loading/loading.module.scss';

const Loading = () => {
  if (!useIsLoading()) return null;
  return (
    <div className={styles.loading}>
      <div className={styles.ellipsis}>
        <div className={styles.ellipsisDot} />
        <div className={styles.ellipsisDot} />
        <div className={styles.ellipsisDot} />
        <div className={styles.ellipsisDot} />
      </div>
    </div>
  );
};

export default Loading;
