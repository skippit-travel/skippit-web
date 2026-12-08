import useI18n from 'i18n/use-i18n';
import Typography from '@mui/material/Typography';
import styles from 'components/public/newsletter/unsubscribe-not-found.module.scss';

const UnsubscribeNotFound = () => {
  const { t } = useI18n();
  return (
    <div className={styles.container}>
      <Typography variant="h2">{t('newsletter.unsubscribe.not-found.title')}</Typography>
    </div>
  );
};

export default UnsubscribeNotFound;
