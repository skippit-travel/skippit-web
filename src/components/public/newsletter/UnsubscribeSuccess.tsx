import useI18n from 'i18n/useI18n';
import Typography from 'components/general/typography/Typography';
import styles from 'components/public/newsletter/UnsubscribeSuccess.module.scss';

const UnsubscribeSuccess = () => {
  const { t } = useI18n();
  return (
    <div className={styles.container}>
      <Typography variant="h2">{t('newsletter.unsubscribe.success.title')}</Typography>
    </div>
  );
}

export default UnsubscribeSuccess;
