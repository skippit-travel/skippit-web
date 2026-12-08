import useI18n from 'i18n/use-i18n';
import Button from '@mui/material/Button';
import styles from 'components/general/search/pagination.module.scss';

type Props = {
  label?: string;
  loadMore: () => void;
};

const Pagination = ({ label, loadMore }: Props) => {
  const { t } = useI18n();
  return (
    <div className={styles.container}>
      <Button
        color="primary"
        variant="contained"
        onClick={loadMore}
      >
        { label ?? t('Pagination.more')}
      </Button>
    </div>
  );
};

export default Pagination;
