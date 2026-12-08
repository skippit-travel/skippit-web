import useI18n from 'i18n/use-i18n';
import Typography from '@mui/material/Typography';
import styles from 'components/public/newsletter/unsubscribe-success.module.scss';

const UnsubscribeSuccess = () => {
  const { t } = useI18n();
  return (
    <div className={styles.container}>
      <Typography variant="h2">{t('newsletter.unsubscribe.success.title')}</Typography>
    </div>
  );
}

export default UnsubscribeSuccess;
